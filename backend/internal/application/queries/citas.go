package queries

import (
	"inomnia-backend/internal/domain/citas"
)

type ListarCitasQuery struct{}

type ListarCitasHandler struct {
	repo citas.Repository
}

func NewListarCitasHandler(repo citas.Repository) *ListarCitasHandler {
	return &ListarCitasHandler{repo: repo}
}

func (h *ListarCitasHandler) Handle(_ ListarCitasQuery) ([]*citas.Cita, error) {
	return h.repo.Listar()
}

type ObtenerCitaQuery struct {
	ID string
}

type ObtenerCitaHandler struct {
	repo citas.Repository
}

func NewObtenerCitaHandler(repo citas.Repository) *ObtenerCitaHandler {
	return &ObtenerCitaHandler{repo: repo}
}

func (h *ObtenerCitaHandler) Handle(q ObtenerCitaQuery) (*citas.Cita, error) {
	return h.repo.BuscarPorID(q.ID)
}