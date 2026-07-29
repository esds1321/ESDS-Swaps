import AIPage from "@/app/features/Component/ai/AIPage";
import ConsentProvider from "@/app/features/Component/privacy/consent/ConsentProvider";

export default function Page() {
  return (
    <ConsentProvider>
      <AIPage />
     
    </ConsentProvider>

  
  );
}