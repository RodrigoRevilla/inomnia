package db

import (
	"database/sql"
	"fmt"
	"time"

	"inomnia-backend/internal/domain/citas"

	_ "modernc.org/sqlite"
)

type SQLiteCitasRepo struct {
	db *sql.DB
}

func NewSQLiteCitasRepo(dbPath string) (*SQLiteCitasRepo, error) {
	conn, err := sql.Open("sqlite", dbPath)
	if err != nil {
		return nil, err
	}
	repo := &SQLiteCitasRepo{db: conn}
	if err := repo.migrate(); err != nil {
		return nil, err
	}
	return repo, nil
}

func (r *SQLiteCitasRepo) migrate() error {
	_, err := r.db.Exec(`
		CREATE TABLE IF NOT EXISTS citas (
			id               TEXT PRIMARY KEY,
			nombre           TEXT NOT NULL,
			email            TEXT NOT NULL,
			telefono         TEXT,
			servicio         TEXT,
			modalidad        TEXT NOT NULL DEFAULT 'presencial',
			mensaje          TEXT,
			fecha_hora       TEXT NOT NULL,
			fuera_de_horario INTEGER NOT NULL DEFAULT 0,
			estado           TEXT NOT NULL DEFAULT 'pendiente',
			creada_en        TEXT NOT NULL
		)
	`)
	if err != nil {
		return err
	}

	r.db.Exec(`ALTER TABLE citas ADD COLUMN modalidad TEXT NOT NULL DEFAULT 'presencial'`)
	r.db.Exec(`ALTER TABLE citas ADD COLUMN fuera_de_horario INTEGER NOT NULL DEFAULT 0`)

	return nil
}

func (r *SQLiteCitasRepo) Guardar(c *citas.Cita) error {
	fueraInt := 0
	if c.FueraDeHorario {
		fueraInt = 1
	}
	_, err := r.db.Exec(
		`INSERT INTO citas
		 (id, nombre, email, telefono, servicio, modalidad, mensaje, fecha_hora, fuera_de_horario, estado, creada_en)
		 VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
		c.ID, c.Nombre, c.Email, c.Telefono,
		string(c.Servicio), string(c.Modalidad), c.Mensaje,
		c.FechaHora.Format(time.RFC3339),
		fueraInt,
		string(c.Estado),
		c.CreadaEn.Format(time.RFC3339),
	)
	return err
}

func (r *SQLiteCitasRepo) BuscarPorID(id string) (*citas.Cita, error) {
	row := r.db.QueryRow(
		`SELECT id, nombre, email, telefono, servicio, modalidad, mensaje,
		        fecha_hora, fuera_de_horario, estado, creada_en
		 FROM citas WHERE id = ?`, id,
	)
	return scanCita(row)
}

func (r *SQLiteCitasRepo) Listar() ([]*citas.Cita, error) {
	rows, err := r.db.Query(
		`SELECT id, nombre, email, telefono, servicio, modalidad, mensaje,
		        fecha_hora, fuera_de_horario, estado, creada_en
		 FROM citas ORDER BY fecha_hora ASC`,
	)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var result []*citas.Cita
	for rows.Next() {
		c, err := scanCita(rows)
		if err != nil {
			return nil, err
		}
		result = append(result, c)
	}
	return result, nil
}

func (r *SQLiteCitasRepo) ActualizarEstado(id string, estado citas.EstadoCita) error {
	res, err := r.db.Exec(
		`UPDATE citas SET estado = ? WHERE id = ?`,
		string(estado), id,
	)
	if err != nil {
		return err
	}
	n, _ := res.RowsAffected()
	if n == 0 {
		return fmt.Errorf("cita %s no encontrada", id)
	}
	return nil
}

type scanner interface {
	Scan(dest ...any) error
}

func scanCita(s scanner) (*citas.Cita, error) {
	var c citas.Cita
	var fechaStr, creadaStr, servicio, estado, modalidad string
	var fueraInt int

	err := s.Scan(
		&c.ID, &c.Nombre, &c.Email, &c.Telefono,
		&servicio, &modalidad, &c.Mensaje,
		&fechaStr, &fueraInt, &estado, &creadaStr,
	)
	if err != nil {
		return nil, err
	}

	c.Servicio = citas.Servicio(servicio)
	c.Modalidad = citas.Modalidad(modalidad)
	c.Estado = citas.EstadoCita(estado)
	c.FueraDeHorario = fueraInt == 1
	c.FechaHora, _ = time.Parse(time.RFC3339, fechaStr)
	c.CreadaEn, _ = time.Parse(time.RFC3339, creadaStr)
	return &c, nil
}
