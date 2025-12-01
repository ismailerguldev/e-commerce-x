import Image from "next/image"

const AboutUs = () => {
  return (
    <section className="w-full max-w-7xl mx-auto min-h-screen py-16 lg:py-32">
      <div className="px-12 lg:px-24 py-16 bg-white dark:bg-black shadow-lg rounded-2xl grid grid-cols-1 gap-5">
        <h1 className="text-4xl border-b-2 pb-2">About Us</h1>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit.
          Possimus blanditiis a, quae quo excepturi hic quaerat at laudantium,
          exercitationem ad suscipit quis aliquid sit totam id assumenda ipsa reprehenderit
          magnam ex temporibus nisi eum deleniti! Repudiandae quisquam praesentium mollitia,
          quod vero iure ex velit cum ea, incidunt saepe exercitationem voluptate quo iusto corrupti
          perspiciatis sed, itaque similique commodi veniam est dolorem odio quasi. Alias sint quae maiores
          molestias fugiat in suscipit rerum iste, explicabo sequi quas excepturi magni officia cupiditate.
        </p>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Error sit quas minima et officiis atque tenetur voluptatibus
          fugit cupiditate velit sed enim, provident corporis eius totam corrupti,
          earum ipsam soluta! Accusamus commodi, porro nulla officiis quibusdam quae
          praesentium mollitia nam! Ex pariatur, laudantium voluptatem enim quisquam
          ad eius odit molestiae incidunt. Impedit alias omnis consequatur illum natus
          molestiae voluptas saepe expedita, iure iusto eveniet nam consequuntur totam
          repudiandae reiciendis nihil facilis amet eos? Illo consequuntur obcaecati dolore
          eserunt fuga, repellat ut magni iste perferendis tempora. Adipisci temporibus vero,
          incidunt tenetur quaerat quibusdam voluptates? At, nesciunt unde exercitationem natus sunt est?
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="relative aspect-video overflow-hidden rounded-2xl">
            <Image alt="about image" src={"https://picsum.photos/1000"} fill />
          </div>
          <div className="relative aspect-video overflow-hidden rounded-2xl">
            <Image alt="about image" src={"https://picsum.photos/1000"} fill />
          </div>
          <div className="relative aspect-video overflow-hidden rounded-2xl">
            <Image alt="about image" src={"https://picsum.photos/1000"} fill />
          </div>
        </div>
        <p className="text-center">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Debitis, odit...</p>
      </div>
    </section>
  )
}

export default AboutUs