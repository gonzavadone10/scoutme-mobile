import React, { useState } from "react";
import { Text } from "react-native";
import { router } from "expo-router";
import { api, useAuth } from "../lib/scout";
import { Page, Field, Button, S } from "../lib/ui";

const fields = [
  { key: "rival", label: "Rival", numeric: false },
  { key: "goles", label: "Goles", numeric: true },
  { key: "asistencias", label: "Asistencias", numeric: true },
  { key: "minutos", label: "Minutos", numeric: true },
  { key: "tarjetas", label: "Tarjetas", numeric: false },
  { key: "fecha", label: "Fecha (AAAA-MM-DD)", numeric: false },
];

export default function Screen() {
  const { session, ready, request } = useAuth();

  const [f, F] = useState<Record<string, string>>({});
  const [busy, B] = useState(false);
  const [error, E] = useState("");
  const [ok, O] = useState("");

  async function save() {
    B(true);
    E("");
    O("");

    try {
      if (!session) return;

      const p = await api(
        "/perfiles/" + session.user.id
      );

      const n = (k: string) => {
        const v = Number(f[k] || 0);

        if (!Number.isSafeInteger(v) || v < 0) {
          throw new Error("Revisá el campo " + k);
        }

        return v;
      };

      if (!f.rival?.trim()) {
        throw new Error("Ingresá el rival");
      }

      await request("/estadisticas", "POST", {
        perfilId: p.id,
        rival: f.rival,
        partidos: 1,
        goles: n("goles"),
        asistencias: n("asistencias"),
        minutos: n("minutos"),
        tarjetas: f.tarjetas || null,
        fecha: f.fecha || null,
      });

      F({});
      O("Estadística guardada correctamente");
    } catch (e) {
      E(e instanceof Error ? e.message : "Error");
    } finally {
      B(false);
    }
  }

  if (!ready) {
    return (
      <Page>
        <Text style={S.text}>Cargando...</Text>
      </Page>
    );
  }

  if (!session) {
    return (
      <Page>
        <Button
          title="Iniciar sesión"
          onPress={() => router.push("/login")}
        />
      </Page>
    );
  }

  if (!["Jugador", "Admin"].includes(session.user.role)) {
    return (
      <Page>
        <Text style={S.text}>
          No tenés permisos para cargar estadísticas.
        </Text>
      </Page>
    );
  }

  return (
    <Page>
      <Text style={S.title}>
        Cargar estadísticas
      </Text>

      {fields.map(({ key, label, numeric }) => (
        <Field
          key={key}
          label={label}
          value={f[key] || ""}
          set={(v) =>
            F((old) => ({ ...old, [key]: v }))
          }
          numeric={numeric}
        />
      ))}

      {error ? (
        <Text style={S.error}>{error}</Text>
      ) : null}

      {ok ? (
        <Text style={{ color: "#86efac", fontSize: 16 }}>
          {ok}
        </Text>
      ) : null}

      <Button
        title={busy ? "Guardando..." : "Guardar estadística"}
        onPress={save}
        disabled={busy}
      />
    </Page>
  );
}