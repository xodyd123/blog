export default function TagsLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
      <section> 
         {children}
      </section>
    );
  }
  