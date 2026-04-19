package citas

import "time"

type EstadoCita string

const (
	EstadoPendiente  EstadoCita = "pendiente"
	EstadoConfirmada EstadoCita = "confirmada"
	EstadoCancelada  EstadoCita = "cancelada"
)

type Servicio string

const (
	ServicioPrevención    Servicio = "prevencion"
	ServicioLitigio       Servicio = "litigio"
	ServicioPlanificacion Servicio = "planificacion"
)

type Modalidad string

const (
	ModalidadPresencial Modalidad = "presencial"
	ModalidadZoom       Modalidad = "zoom"
	ModalidadMeet       Modalidad = "meet"
)

type Cita struct {
	ID             string
	Nombre         string
	Email          string
	Telefono       string
	Servicio       Servicio
	Modalidad      Modalidad
	Mensaje        string
	FechaHora      time.Time
	FueraDeHorario bool
	Estado         EstadoCita
	CreadaEn       time.Time
}

type Repository interface {
	Guardar(cita *Cita) error
	BuscarPorID(id string) (*Cita, error)
	Listar() ([]*Cita, error)
	ActualizarEstado(id string, estado EstadoCita) error
}
