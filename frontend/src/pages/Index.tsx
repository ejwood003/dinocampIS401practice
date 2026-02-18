import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import CamperCard from "@/components/CamperCard";

interface Camper {
  id: number;
  name: string;
  username: string;
  emoji: string;
}

const API_BASE_URL = "http://localhost:3000";

const Index = () => {
  const queryClient = useQueryClient();

  // Fetch campers from the database
  const { data: campers = [], isLoading, error } = useQuery<Camper[]>({
    queryKey: ["campers"],
    queryFn: async () => {
      const response = await fetch(`${API_BASE_URL}/api/users`);
      if (!response.ok) {
        throw new Error("Failed to fetch campers");
      }
      return response.json();
    },
  });

  // Mutation to update username in the database
  const updateUsernameMutation = useMutation({
    mutationFn: async ({ id, username }: { id: number; username: string }) => {
      const response = await fetch(`${API_BASE_URL}/api/users/${id}/username`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || "Failed to update username");
      }

      return response.json();
    },
    onSuccess: () => {
      // Refetch campers after successful update
      queryClient.invalidateQueries({ queryKey: ["campers"] });
      toast.success("Username updated successfully!");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to update username");
    },
  });

  const updateUsername = (id: number, newUsername: string) => {
    updateUsernameMutation.mutate({ id, username: newUsername });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="py-10 text-center">
        <p className="text-4xl mb-2">🦕</p>
        <h1 className="font-display text-4xl font-bold text-foreground">
          Dino Discovery Camp
        </h1>
        <p className="mt-2 text-muted-foreground text-lg">
          Summer 2026 · Enrolled Campers
        </p>
      </header>

      <main className="mx-auto max-w-xl px-4 pb-16 space-y-4">
        {isLoading && (
          <div className="text-center py-8 text-muted-foreground">
            Loading campers...
          </div>
        )}
        {error && (
          <div className="text-center py-8 text-destructive">
            Error loading campers: {error instanceof Error ? error.message : "Unknown error"}
          </div>
        )}
        {!isLoading && !error && campers.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No campers found. Make sure your database is seeded.
          </div>
        )}
        {campers.map((c) => (
          <CamperCard
            key={c.id}
            name={c.name}
            username={c.username}
            emoji={c.emoji}
            onSave={(newUsername) => updateUsername(c.id, newUsername)}
            isSaving={updateUsernameMutation.isPending}
          />
        ))}
      </main>
    </div>
  );
};

export default Index;
