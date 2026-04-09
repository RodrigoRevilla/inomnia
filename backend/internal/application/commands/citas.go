package commands

import (
	"fmt"
	"time"

	"github.com/google/uuid"
	"inomnia-backend/internal/domain/citas"
)


type AgendarCitaCmd struct {
	Nombre   string
	Email    string
	Telefono string
	Servicio citas.Servicio
	Mensaje  string
	Fecha    string
}

type AgendarCitaResult struct {
	ID string
}

type AgendarCitaHandler struct {
	repo citas.Repository
}

func NewAgendarCitaHandler(repo citas.Repository) *AgendarCitaHandler {
	return &AgendarCitaHandler{repo: repo}
}

func (h *AgendarCitaHandler) Handle(cmd AgendarCitaCmd) (*AgendarCitaResult, error) {
	if cmd.Nombre == "" || cmd.Email == "" || cmd.Fecha == "" {
		return nil, fmt.Errorf("nombre, email y fecha son requeridos")
	}

	fechaHora, err := time.ParseInLocation("2006-01-02T15:04", cmd.Fecha, time.UTC)
	if err != nil {
		return nil, fmt.Errorf("formato de fecha inválido: %w", err)
	}

	if fechaHora.Before(time.Now()) {
		return nil, fmt.Errorf("la fecha debe ser futura")
	}

	c := &citas.Cita{
		ID:        uuid.NewString(),
		Nombre:    cmd.Nombre,
		Email:     cmd.Email,
		Telefono:  cmd.Telefono,
		Servicio:  cmd.Servicio,
		Mensaje:   cmd.Mensaje,
		FechaHora: fechaHora,
		Estado:    citas.EstadoPendiente,
		CreadaEn:  time.Now(),
	}

	if err := h.repo.Guardar(c); err != nil {
		return nil, err
	}
	return &AgendarCitaResult{ID: c.ID}, nil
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