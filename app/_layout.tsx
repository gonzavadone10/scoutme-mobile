import { DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { AuthProvider } from "../lib/scout";

export default function RootLayout() {
  return (
    <ThemeProvider value={DefaultTheme}>
      <AuthProvider>
        <Stack
          screenOptions={{
            headerStyle: {
              backgroundColor: "#0D3B73",
            },
            headerTintColor: "#fff",
            headerShadowVisible: false,
            headerBackTitle: "Atrás",
            headerBackButtonDisplayMode: "generic",
          }}
        >
          <Stack.Screen
            name="(tabs)"
            options={{
              headerShown: false,
              title: "Inicio",
            }}
          />
          <Stack.Screen
            name="login"
            options={{ title: "Iniciar sesión" }}
          />
          <Stack.Screen
            name="register"
            options={{ title: "Registro" }}
          />
          <Stack.Screen
            name="compare"
            options={{ title: "Comparar jugadores" }}
          />
          <Stack.Screen
            name="create-profile"
            options={{ title: "Perfil deportivo" }}
          />
          <Stack.Screen
            name="my-profile"
            options={{ title: "Mi perfil" }}
          />
          <Stack.Screen
            name="player-profile"
            options={{ title: "Jugador" }}
          />
          <Stack.Screen
            name="stats"
            options={{ title: "Estadísticas" }}
          />
        </Stack>
      </AuthProvider>
    </ThemeProvider>
  );
}
