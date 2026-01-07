export function SobreNosotros() {
    const infoNosotros = [
        { "title": "Nuestra Historia", "content": "Kum Dem fue fundado en 1995 con la misión de ofrecer auténtica comida vietnamita en un ambiente acogedor." },
        { "title": "Nuestro Equipo", "content": "Contamos con un equipo de chefs expertos y personal dedicado que se esfuerza por superar las expectativas de nuestros clientes." },

    ]
    const infoMisionVision = [
        { "title": "Nuestra Misión", "content": "Brindar a nuestros clientes una experiencia culinaria única que combine sabores tradicionales con un servicio excepcional.", icons: "Misión" },
        { "title": "Nuestra Visión", "content": "Ser reconocidos como el restaurante vietnamita líder en la región, conocido por nuestra calidad, autenticidad y hospitalidad.", icons: "Visión" },
    ]

    const photo = [
        { "imgSrc": "./../../../public/ImagendePruebaComida.jpg", "altText": "Foto de nuestro restaurante 1" },
    ]
    return (
        <section id="sobreNosotros" className="p-8 bg-white">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8">
                {/* Texto */}
                <div className="flex-1 space-y-6">
                    {infoNosotros.map((item, index) => (
                        <div key={index}>
                            <h3 className="text-2xl font-bold mb-2 text-red-700">{item.title}</h3>
                            <p className="text-gray-700">{item.content}</p>
                        </div>
                    ))}


                </div>

                {/* Imagen */}
                <div className="flex-1">
                    <img
                        src={photo[0].imgSrc}
                        alt={photo[0].altText}
                        className="w-full h-auto rounded-lg shadow-lg"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                {infoMisionVision.map((item, index) => (
                    <div
                        key={index}
                        className="bg-red-400 rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow duration-300"
                    >
                        <h3 className="text-2xl font-bold mb-2 text-red-700 text-center">{item.title}</h3>
                        <p className="text-gray-700">{item.content}</p>
                    </div>
                ))}
            </div>

        </section>
    );
}