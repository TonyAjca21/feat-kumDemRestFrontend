export function MenuNavBar() {
  const itemNavBar = [
    { name: "Inicio", href: "inicio" },
    { name: "Menú", href: "menu" },
    { name: "Nosotros", href: "nosotros" },
     { name: "Ubicación", href: "ubicacion" },
    { name: "Contacto", href: "contacto" },
  ];
  return(
        <section id="menuNavBar">

           <div className="ml-30">
            <img src="/images/logo.png" alt="Logo Kum Dem" className="min-h-3 max-sm:"/>
           </div>

           <div className="flex justify-end gap-4 space-x-2 mr-12 hover:underline ">
              {itemNavBar.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-gray-700 hover:text-amber-500 transition-colors duration-300"
                >
                  {item.name}
                </a>
              ))}
           </div>
        </section>
  );
}