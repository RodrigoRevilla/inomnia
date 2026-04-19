package auth

type Credentials struct {
	Usuario  string
	Password string
}

type TokenService interface {
	Generar(usuario string) (string, error)
	Validar(token string) (string, error)
}
