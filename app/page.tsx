import { LpShell } from "@/components/LpShell";
import { StateScreen } from "@/components/StateScreen";

export default function HomePage() {
  return (
    <LpShell>
      <StateScreen
        variant="invalid"
        title="Link ungültig oder abgelaufen"
        message="Bitte verwenden Sie den persönlichen Link aus Ihrer Nachricht, um einen Besichtigungstermin zu buchen."
      />
    </LpShell>
  );
}
