
const ContactPage = () => {
  return (
    <section className="w-full max-w-7xl mx-auto min-h-screen py-16 lg:py-32">
      <div className="px-12 lg:px-24 py-16 bg-white dark:bg-black shadow-lg rounded-2xl grid grid-cols-1 gap-5">
        <h1 className="text-4xl border-b-2 pb-2">Contact With Us</h1>
        <div className="grid grid-cols-2 gap-16">
          <p className="text-lg col-span-2 lg:col-span-1">Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Possimus blanditiis a, quae quo excepturi hic quaerat at laudantium,
            exercitationem ad suscipit quis aliquid sit totam id assumenda ipsa reprehenderit
            magnam ex temporibus nisi eum deleniti! Repudiandae quisquam praesentium mollitia,
            quod vero iure ex velit cum ea, incidunt saepe exercitationem voluptate quo iusto corrupti
            perspiciatis sed, itaque similique commodi veniam est dolorem odio quasi. Alias sint quae maiores
            molestias fugiat in suscipit rerum iste, explicabo sequi quas excepturi magni officia cupiditate.
          </p>
          <div className="w-full col-span-2 lg:col-span-1 mx-auto">
            <form className="grid grid-cols-1 gap-8 bg-white dark:bg-black rounded-2xl">
              <div className="w-full relative">
                <input
                  type="text"
                  id="email"
                  placeholder=" "
                  className="w-full p-1 border  outline-0 peer pt-3"
                />
                <label
                  htmlFor="email"
                  className="text-black dark:text-white peer-focus:text-black peer-placeholder-shown:text-gray-500 dark:peer-placeholder-shown:text-white absolute left-4 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-focus:top-0 top-0 -translate-y-1/2 transition-all duration-300 peer-focus:text-xs text-xs peer-placeholder-shown:text-base">Email
                </label>
              </div>
              <div className="max-w-lg w-full mx-auto relative">
                <input
                  type="tel"
                  id="phone"
                  placeholder=" "
                  className="w-full p-1 border  outline-0 peer pt-3"
                />
                <label
                  htmlFor="phone"
                  className="text-black dark:text-white peer-focus:text-black peer-placeholder-shown:text-gray-500 dark:peer-placeholder-shown:text-white absolute left-4 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-focus:top-0 top-0 -translate-y-1/2 transition-all duration-300 peer-focus:text-xs text-xs peer-placeholder-shown:text-base">Phone
                </label>
              </div>
              <div className="max-w-lg w-full mx-auto relative">
                <textarea
                  id="message"
                  placeholder=" "
                  className="w-full pt-3 px-1 border  outline-0 peer"
                />
                <label
                  htmlFor="message"
                  className="text-black dark:text-white peer-focus:text-black peer-placeholder-shown:text-gray-500 dark:peer-placeholder-shown:text-white absolute left-4 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-focus:top-0 top-0 -translate-y-1/2 transition-all duration-300 peer-focus:text-xs text-xs peer-placeholder-shown:text-base">Message
                </label>
              </div>
              <button type="submit" className="bg-black text-white cursor-pointer border py-3">Send</button>
            </form>
          </div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d195884.3004302636!2d32.62268064953966!3d39.90352329867202!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d347d520732db1%3A0xbdc57b0c0842b8d!2sAnkara!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str"
            className=" w-full lg:w-5/6 mx-auto col-span-2 aspect-video"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps"
          ></iframe>
        </div>
      </div>
    </section>
  )
}

export default ContactPage