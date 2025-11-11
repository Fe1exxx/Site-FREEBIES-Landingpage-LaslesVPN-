export default function Subscribe() {
  return (
   <section className="max-w-285 sm:flex md:m-auto rounded-2xl ml-5 mr-5 p-14  justify-between items-center shadow-2xl">
        <div className="div-text">
            <h2 className="text-2xl font-bold sm:text-left md:text-3xl text-center">Subscribe Now for<br />Get Special Features!</h2>
            <p className="mt-5 sm:text-left text-center">Let's subscribe with us and find the fun.</p>
        </div>
        <button className="w-42 sm:w-62 h-15 text-center bg-[#F53838] md:m-0 block m-auto mt-4 rounded-xl text-white shadow-2xl shadow-[#F53838] hover:bg-[#d73030] cursor-pointer">
            Subscribe Now
        </button>
   </section>
  );
}