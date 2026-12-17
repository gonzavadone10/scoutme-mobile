import React, { useCallback, useState } from "react";
import { Text, Alert, TouchableOpacity } from "react-native";
import { router, useFocusEffect } from "expo-router";
import { api, ApiError, useAuth } from "../lib/scout";
import { Page, Button, S } from "../lib/ui";

const profileFields = [
  { key: "edad", label: "Edad" },
  { key: "posicion", label: "Posición" },
  { key: "club", label: "Club" },
  { key: "pie_habil", label: "Pie hábil" },
  { key: "biografia", label: "Biografía" },
  { key: "estado_fisico", label: "Estado físico" },
  { key: "nacionalidad", label: "Nacionalidad" },
  { key: "altura", label: "Altura" },
  { key: "peso", label: "Peso" },
];

const statFields = [
  { key: "partidos", label: "Partidos" },
  { key: "goles", label: "Goles" },
  { key: "asistencias", label: "Asistencias" },
  { key: "minutos", label: "Minutos" },
];

export default function Screen() {
  const { session, ready, request } = useAuth();

  const [p, P] = useState<any>(null);
  const [stats, T] = useState<any[]>([]);
  const [error, E] = useState("");
  const [loading, L] = useState(true);
  const [deleting, setDeleting] = useState(false);

  const id = session?.user.id;

  useFocusEffect(
    useCallback(() => {
      let active = true;

      P(null);
      T([]);
      E("");
      L(true);

      if (id) {
        api("/perfiles/" + id)
          .then(async (p) => {
            const s = await api<any[]>(
              "/estadisticas/" + p.id
            );

            if (active) {
              P(p);
              T(s);
            }
          })
          .catch((e) => {
            if (
              active &&
              !(e instanceof ApiError && e.status === 404)
            ) {
              E(e.message);
            }
          })
          .finally(() => {
            if (active) L(false);
          });
      }

      return () => {
        active = false;
      };
    }, [id])
  );

  async function deleteProfile() {
    if (!session || deleting) return;

    setDeleting(true);

    try {
      await request(
        "/perfiles/" + session.user.id,
        "DELETE"
      );

      P(null);
      T([]);
      E("");

      Alert.alert(
        "Perfil eliminado",
        "Tu perfil deportivo fue eliminado correctamente."
      );
    } catch (e) {
      Alert.alert(
        "No se pudo eliminar el perfil",
        e instanceof Error
          ? e.message
          : "Ocurrió un error inesperado."
      );
    } finally {
      setDeleting(false);
    }
  }

  function confirmDelete() {
    Alert.alert(
      "¿Eliminar perfil deportivo?",
      "Esta acción eliminará tu perfil deportivo y sus estadísticas asociadas. Tu cuenta seguirá activa. Esta acción no se puede deshacer.",
      [
        {
          text: "Cancelar",
          style: "cancel",
        },
        {
          text: "Eliminar",
          style: "destructive",
          onPress: deleteProfile,
        },
      ]
    );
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

  return (
    <Page>
      <Text style={S.title}>
        {session.user.nombreCompleto}
      </Text>

      {loading ? (
        <Text style={S.text}>Cargando...</Text>
      ) : error ? (
        <Text style={S.error}>{error}</Text>
      ) : p ? (
        <>
          {profileFields.map(({ key, label }) => (
            <Text key={key} style={S.text}>
              <Text style={{ fontWeight: "700" }}>
                {label}:{" "}
              </Text>
              {p[key] ?? "Sin informar"}
            </Text>
          ))}

          {statFields.map(({ key, label }) => (
            <Text key={key} style={S.text}>
              <Text style={{ fontWeight: "700" }}>
                {label}:{" "}
              </Text>
              {stats.reduce(
                (a, s) => a + Number(s[key] || 0),
                0
              )}
            </Text>
          ))}

          <Button
            title="Editar perfil"
            onPress={() => router.push("/create-profile")}
            disabled={deleting}
          />

          <Button
            title="Cargar estadísticas"
            onPress={() => router.push("/stats")}
            disabled={deleting}
          />

          <TouchableOpacity
            onPress={confirmDelete}
            disabled={deleting}
            style={{
              backgroundColor: "#dc2626",
              padding: 15,
              borderRadius: 12,
              marginTop: 8,
              opacity: deleting ? 0.5 : 1,
            }}
          >
            <Text
              style={{
                color: "#ffffff",
                fontWeight: "800",
                textAlign: "center",
              }}
            >
              {deleting
                ? "Eliminando perfil..."
                : "Eliminar perfil deportivo"}
            </Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <Text style={S.text}>
            Todavía no tenés perfil deportivo.
          </Text>

          <Button
            title="Crear perfil"
            onPress={() => router.push("/create-profile")}
          />
        </>
      )}
    </Page>
  );
}