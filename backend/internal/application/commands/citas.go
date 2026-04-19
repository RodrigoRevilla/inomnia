package commands

import (
	"fmt"
	"time"

	"inomnia-backend/internal/domain/citas"

	"github.com/google/uuid"
)

type EmailSender interface {
	EnviarConfirmacionCliente(nombre, email, fecha, servicio, modalidad string, fueraDeHorario bool) error
	EnviarNotificacionDespacho(nombre, email, telefono, fecha, servicio, modalidad, mensaje string, fueraDeHorario bool) error
}

type AgendarCitaCmd struct {
	Nombre    string
	Email     string
	Telefono  string
	Servicio  citas.Servicio
	Modalidad citas.Modalidad
	Mensaje   string
	Fecha     string
}

type AgendarCitaResult struct {
	ID             string
	FueraDeHorario bool
}

type AgendarCitaHandler struct {
	repo  citas.Repository
	email EmailSender
}

func NewAgendarCitaHandler(repo citas.Repository, email EmailSender) *AgendarCitaHandler {
	return &AgendarCitaHandler{repo: repo, email: email}
}

func (h *AgendarCitaHandler) Handle(cmd AgendarCitaCmd) (*AgendarCitaResult, error) {
	if cmd.Nombre == "" || cmd.Email == "" || cmd.Fecha == "" {
		return nil, fmt.Errorf("nombre, email y fecha son requeridos")
	}

	loc, _ := time.LoadLocation("America/Mexico_City")
	fechaHora, err := time.ParseInLocation("2006-01-02T15:04", cmd.Fecha, loc)
	if err != nil {
		return nil, fmt.Errorf("formato de fecha inválido: %w", err)
	}

	ahora := time.Now().In(loc)
	if fechaHora.Before(ahora) {
		return nil, fmt.Errorf("la fecha debe ser futura")
	}

	existentes, err := h.repo.Listar()
	if err != nil {
		return nil, fmt.Errorf("error verificando disponibilidad: %w", err)
	}
	for _, c := range existentes {
		if c.Estado == citas.EstadoCancelada {
			continue
		}
		diff := c.FechaHora.Sub(fechaHora)
		if diff < 0 {
			diff = -diff
		}
		if diff < 30*time.Minute {
			return nil, fmt.Errorf("ya existe una cita en ese horario, elige otro con al menos 30 minutos de diferencia")
		}
	}

	dia := fechaHora.Weekday()
	hora := fechaHora.Hour()
	fueraDeHorario := dia == time.Saturday ||
		dia == time.Sunday ||
		hora < 9 ||
		hora >= 17

	modalidad := cmd.Modalidad
	if modalidad == "" {
		modalidad = citas.ModalidadPresencial
	}

	c := &citas.Cita{
		ID:             uuid.NewString(),
		Nombre:         cmd.Nombre,
		Email:          cmd.Email,
		Telefono:       cmd.Telefono,
		Servicio:       cmd.Servicio,
		Modalidad:      modalidad,
		Mensaje:        cmd.Mensaje,
		FechaHora:      fechaHora,
		FueraDeHorario: fueraDeHorario,
		Estado:         citas.EstadoPendiente,
		CreadaEn:       ahora,
	}

	if err := h.repo.Guardar(c); err != nil {
		return nil, err
	}

	fechaStr := fechaHora.Format("02/01/2006 15:04")
	go h.email.EnviarConfirmacionCliente(
		cmd.Nombre, cmd.Email, fechaStr,
		string(cmd.Servicio), string(modalidad), fueraDeHorario,
	)
	go h.email.EnviarNotificacionDespacho(
		cmd.Nombre, cmd.Email, cmd.Telefono, fechaStr,
		string(cmd.Servicio), string(modalidad), cmd.Mensaje, fueraDeHorario,
	)

	return &AgendarCitaResult{ID: c.ID, FueraDeHorario: fueraDeHorario}, nil
}

type CambiarEstadoCmd struct {
	ID     string
	Estado citas.EstadoCita
}

type CambiarEstadoHandler struct {
	repo citas.Repository
}

func NewCambiarEstadoHandler(repo citas.Repository) *CambiarEstadoHandler {
	return &CambiarEstadoHandler{repo: repo}
}

func (h *CambiarEstadoHandler) Handle(cmd CambiarEstadoCmd) error {
	_, err := h.repo.BuscarPorID(cmd.ID)
	if err != nil {
		return fmt.Errorf("cita no encontrada: %w", err)
	}
	return h.repo.ActualizarEstado(cmd.ID, cmd.Estado)
}
