package main

import (
	"fmt"
	"log"
	"net/http"
	"os"

	"github.com/go-chi/chi/v5"
	"github.com/go-chi/chi/v5/middleware"
	"github.com/go-chi/cors"

	"inomnia-backend/internal/application/commands"
	"inomnia-backend/internal/application/queries"
	"inomnia-backend/internal/infrastructure/db"
	"inomnia-backend/internal/infrastructure/http/handlers"
)

func main() {
	dbPath := os.Getenv("DB_PATH")
	if dbPath == "" {
		dbPath = "inomnia.db"
	}
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	repo, err := db.NewSQLiteCitasRepo(dbPath)
	if err != nil {
		log.Fatalf("error abriendo DB: %v", err)
	}

	citasH := handlers.NewCitasHandler(
		commands.NewAgendarCitaHandler(repo),
		commands.NewCambiarEstadoHandler(repo),
		queries.NewListarCitasHandler(repo),
		queries.NewObtenerCitaHandler(repo),
	)

	r := chi.NewRouter()
	r.Use(middleware.Logger)
	r.Use(middleware.Recoverer)
	r.Use(cors.Handler(cors.Options{
		AllowedOrigins: []string{"*"},
		AllowedMethods: []string{"GET", "POST", "PATCH", "OPTIONS"},
		AllowedHeaders: []string{"Content-Type", "Authorization"},
	}))

	r.Route("/api/citas", func(r chi.Router) {
		r.Post("/", citasH.Agendar)
		r.Get("/", citasH.Listar)
		r.Get("/{id}", citasH.Obtener)
		r.Patch("/{id}/estado", citasH.CambiarEstado)
	})

	r.Get("/health", func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
		fmt.Fprint(w, `{"ok":true}`)
	})

	log.Printf("Servidor en :%s", port)
	log.Fatal(http.ListenAndServe(":"+port, r))
}