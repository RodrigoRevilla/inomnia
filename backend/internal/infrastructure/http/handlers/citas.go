package handlers

import (
	"encoding/json"
	"net/http"

	"inomnia-backend/internal/application/commands"
	"inomnia-backend/internal/application/queries"
	"inomnia-backend/internal/domain/citas"

	"github.com/go-chi/chi/v5"
)

type CitasHandler struct {
	agendar       *commands.AgendarCitaHandler
	cambiarEstado *commands.CambiarEstadoHandler
	listar        *queries.ListarCitasHandler
	obtener       *queries.ObtenerCitaHandler
}

func NewCitasHandler(
	agendar *commands.AgendarCitaHandler,
	cambiarEstado *commands.CambiarEstadoHandler,
	listar *queries.ListarCitasHandler,
	obtener *queries.ObtenerCitaHandler,
) *CitasHandler {
	return &CitasHandler{agendar, cambiarEstado, listar, obtener}
}

func respond(w http.ResponseWriter, status int, data any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(map[string]any{"ok": true, "data": data})
}

func respondErr(w http.ResponseWriter, status int, msg string) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(map[string]any{"ok": false, "error": msg})
}

func (h *CitasHandler) Agendar(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Nombre    string `json:"nombre"`
		Email     string `json:"email"`
		Telefono  string `json:"telefono"`
		Servicio  string `json:"servicio"`
		Modalidad string `json:"modalidad"`
		Mensaje   string `json:"mensaje"`
		Fecha     string `json:"fecha"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		respondErr(w, http.StatusBadRequest, "cuerpo inválido")
		return
	}

	result, err := h.agendar.Handle(commands.AgendarCitaCmd{
		Nombre:    req.Nombre,
		Email:     req.Email,
		Telefono:  req.Telefono,
		Servicio:  citas.Servicio(req.Servicio),
		Modalidad: citas.Modalidad(req.Modalidad),
		Mensaje:   req.Mensaje,
		Fecha:     req.Fecha,
	})
	if err != nil {
		respondErr(w, http.StatusBadRequest, err.Error())
		return
	}
	respond(w, http.StatusCreated, result)
}

func (h *CitasHandler) Listar(w http.ResponseWriter, r *http.Request) {
	lista, err := h.listar.Handle(queries.ListarCitasQuery{})
	if err != nil {
		respondErr(w, http.StatusInternalServerError, err.Error())
		return
	}
	if lista == nil {
		lista = []*citas.Cita{}
	}
	respond(w, http.StatusOK, lista)
}

func (h *CitasHandler) Obtener(w http.ResponseWriter, r *http.Request) {
	id := chi.URLParam(r, "id")
	c, err := h.obtener.Handle(queries.ObtenerCitaQuery{ID: id})
	if err != nil {
		respondErr(w, http.StatusNotFound, "cita no encontrada")
		return
	}
	respond(w, http.StatusOK, c)
}

func (h *CitasHandler) CambiarEstado(w http.ResponseWriter, r *http.Request) {
	id := chi.URLParam(r, "id")
	var req struct {
		Estado string `json:"estado"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		respondErr(w, http.StatusBadRequest, "cuerpo inválido")
		return
	}
	if err := h.cambiarEstado.Handle(commands.CambiarEstadoCmd{
		ID:     id,
		Estado: citas.EstadoCita(req.Estado),
	}); err != nil {
		respondErr(w, http.StatusBadRequest, err.Error())
		return
	}
	respond(w, http.StatusOK, map[string]string{"id": id, "estado": req.Estado})
}
