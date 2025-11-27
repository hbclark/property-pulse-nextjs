import "@/assets/styles/global.css";
export const metadata = {
  title: "Property Pulse",
  description: "Find the perfect rental property with Property Pulse.",
  keywords: "rental,property,real estate",
};
const MainLayout = ({ children }) => {
  return (
    <html suppressHydrationWarning={true}>
      <body suppressHydrationWarning={true}>
        <main>{children}</main>
      </body>
    </html>
  );
};

export default MainLayout;
