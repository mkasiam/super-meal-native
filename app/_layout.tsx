import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { Provider as PaperProvider } from "react-native-paper";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { theme } from "../src/theme";

const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <PaperProvider theme={theme}>
          <Stack
            screenOptions={{
              headerShadowVisible: false,
              headerTitleAlign: "center",
            }}
          >
            <Stack.Screen name="index" options={{ title: "Meals" }} />

            <Stack.Screen
              name="category/[category]"
              options={{ title: "Category" }}
            />

            <Stack.Screen name="meal/[meal]" options={{ title: "Recipe" }} />
          </Stack>
        </PaperProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
