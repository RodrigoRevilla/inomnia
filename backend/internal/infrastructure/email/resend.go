package email

import (
	"fmt"
	"os"

	"github.com/resend/resend-go/v2"
)

type EmailService struct {
	client *resend.Client
	from   string
}

func NewEmailService() *EmailService {
	apiKey := os.Getenv("RESEND_API_KEY")
	return &EmailService{
		client: resend.NewClient(apiKey),
		from:   "In Omnia Paratus <onboarding@resend.dev>",
	}
}

func (s *EmailService) EnviarConfirmacionCliente(nombre, email, fecha, servicio, modalidad string, fueraDeHorario bool) error {
	asunto := "Solicitud de cita recibida — In Omnia Paratus"

	aviso := ""
	if fueraDeHorario {
		aviso = `
		<div style="background:#fff8e6;border:1px solid #f0c060;padding:12px 16px;margin:16px 0;border-radius:4px;color:#7a5c00;font-size:14px">
			⚠️ Tu solicitud está fuera del horario habitual (Lun–Vie 9:00–17:00).
			Nuestro equipo revisará tu disponibilidad y te contactará para confirmar.
		</div>`
	}

	cuerpo := fmt.Sprintf(`
	<div style="font-family:'Lato',sans-serif;max-width:600px;margin:0 auto;background:#1a0f1e;color:white;padding:40px">
		<div style="text-align:center;margin-bottom:32px">
			<p style="font-family:Georgia,serif;font-size:28px;color:#C9A84C;margin:0">In Omnia Paratus</p>
			<p style="font-size:11px;letter-spacing:0.3em;color:rgba(255,255,255,0.4);text-transform:uppercase;margin:4px 0 0">
				Despacho &amp; Estudio Jurídico
			</p>
		</div>

		<h2 style="font-family:Georgia,serif;font-size:22px;color:white;margin-bottom:8px">
			Hola, %s
		</h2>
		<p style="color:rgba(255,255,255,0.6);line-height:1.6">
			Hemos recibido tu solicitud de cita. A continuación los detalles:
		</p>

		%s

		<div style="background:rgba(255,255,255,0.05);border:1px solid rgba(201,168,76,0.2);padding:24px;margin:24px 0">
			<table style="width:100%%;font-size:14px">
				<tr>
					<td style="color:rgba(255,255,255,0.4);padding:6px 0;width:40%%">Servicio</td>
					<td style="color:white;padding:6px 0">%s</td>
				</tr>
				<tr>
					<td style="color:rgba(255,255,255,0.4);padding:6px 0">Fecha solicitada</td>
					<td style="color:white;padding:6px 0">%s</td>
				</tr>
				<tr>
					<td style="color:rgba(255,255,255,0.4);padding:6px 0">Modalidad</td>
					<td style="color:white;padding:6px 0">%s</td>
				</tr>
			</table>
		</div>

		<p style="color:rgba(255,255,255,0.6);line-height:1.6;font-size:14px">
			Nuestro equipo revisará tu solicitud y te contactará a la brevedad para confirmar.
			Si tienes dudas puedes escribirnos a
			<a href="mailto:despacho.paratus@gmail.com" style="color:#C9A84C">despacho.paratus@gmail.com</a>
			o llamarnos al <strong style="color:white">951 112 77 49</strong>.
		</p>

		<div style="border-top:1px solid rgba(255,255,255,0.08);margin-top:32px;padding-top:16px;text-align:center">
			<p style="color:rgba(255,255,255,0.25);font-size:12px">
				Dalias 300, Reforma, Oaxaca de Juárez, Oax. · @inomniaparatusdespacho
			</p>
		</div>
	</div>
	`, nombre, aviso, servicio, fecha, modalidad)

	params := &resend.SendEmailRequest{
		From:    s.from,
		To:      []string{email},
		Subject: asunto,
		Html:    cuerpo,
	}

	_, err := s.client.Emails.Send(params)
	return err
}

func (s *EmailService) EnviarNotificacionDespacho(nombre, email, telefono, fecha, servicio, modalidad, mensaje string, fueraDeHorario bool) error {
	asunto := "🔔 Nueva cita agendada — In Omnia Paratus"

	etiqueta := ""
	if fueraDeHorario {
		etiqueta = `<span style="background:#f0c060;color:#7a5c00;padding:2px 8px;font-size:12px;border-radius:3px">FUERA DE HORARIO</span>`
	}

	msgHTML := ""
	if mensaje != "" {
		msgHTML = fmt.Sprintf(`
		<tr>
			<td style="color:rgba(255,255,255,0.4);padding:6px 0;vertical-align:top">Mensaje</td>
			<td style="color:white;padding:6px 0">%s</td>
		</tr>`, mensaje)
	}

	cuerpo := fmt.Sprintf(`
	<div style="font-family:'Lato',sans-serif;max-width:600px;margin:0 auto;background:#1a0f1e;color:white;padding:40px">
		<div style="text-align:center;margin-bottom:32px">
			<p style="font-family:Georgia,serif;font-size:28px;color:#C9A84C;margin:0">In Omnia Paratus</p>
			<p style="font-size:11px;letter-spacing:0.3em;color:rgba(255,255,255,0.4);text-transform:uppercase;margin:4px 0 0">
				Nueva solicitud de cita
			</p>
		</div>

		<div style="display:flex;align-items:center;gap:8px;margin-bottom:24px">
			<h2 style="font-family:Georgia,serif;font-size:20px;color:white;margin:0">
				Nueva cita de %s
			</h2>
			%s
		</div>

		<div style="background:rgba(255,255,255,0.05);border:1px solid rgba(201,168,76,0.2);padding:24px;margin:24px 0">
			<table style="width:100%%;font-size:14px">
				<tr>
					<td style="color:rgba(255,255,255,0.4);padding:6px 0;width:40%%">Nombre</td>
					<td style="color:white;padding:6px 0">%s</td>
				</tr>
				<tr>
					<td style="color:rgba(255,255,255,0.4);padding:6px 0">Correo</td>
					<td style="color:#C9A84C;padding:6px 0">%s</td>
				</tr>
				<tr>
					<td style="color:rgba(255,255,255,0.4);padding:6px 0">Teléfono</td>
					<td style="color:white;padding:6px 0">%s</td>
				</tr>
				<tr>
					<td style="color:rgba(255,255,255,0.4);padding:6px 0">Servicio</td>
					<td style="color:white;padding:6px 0">%s</td>
				</tr>
				<tr>
					<td style="color:rgba(255,255,255,0.4);padding:6px 0">Fecha solicitada</td>
					<td style="color:white;padding:6px 0">%s</td>
				</tr>
				<tr>
					<td style="color:rgba(255,255,255,0.4);padding:6px 0">Modalidad</td>
					<td style="color:white;padding:6px 0">%s</td>
				</tr>
				%s
			</table>
		</div>

		<div style="border-top:1px solid rgba(255,255,255,0.08);margin-top:32px;padding-top:16px;text-align:center">
			<p style="color:rgba(255,255,255,0.25);font-size:12px">
				In Omnia Paratus · Panel Admin
			</p>
		</div>
	</div>
	`, nombre, etiqueta, nombre, email, telefono, servicio, fecha, modalidad, msgHTML)

	params := &resend.SendEmailRequest{
		From:    s.from,
		To:      []string{"despacho.paratus@gmail.com"},
		Subject: asunto,
		Html:    cuerpo,
	}

	_, err := s.client.Emails.Send(params)
	return err
}
