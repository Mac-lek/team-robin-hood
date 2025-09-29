import { ExternalLink } from "lucide-react";

const faqs = [
  "What's your cancellation policy?",
  "What documents do I need to rent a car?",
  "Can I book as a guest?",
  "What are the rental terms for cars?",
];

function HelpSection() {
  return (
    <div className="flex items-center justify-center min-h-screen px-4">
      <section className="grid md:grid-cols-2 gap-8 p-8 bg-[#F2F2F2] rounded-[20px] shadow-lg w-full max-w-[1200px]">
        <div className="flex flex-col gap-9 items-center md:items-start">
          <div className="bg-[#E6E6E6] flex flex-col gap-1 px-4 py-5 rounded-[10px] w-full md:w-[338px] text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold">Need Help?</h2>
            <p className="text-gray-700">Quick answers to common questions</p>
          </div>
          
          <div className="w-full">
            <img
              src="/help-car.png"
              alt="Car rental"
              className="object-cover w-full rounded-[12px]"
            />
          </div>
        </div>

        <div className="space-y-8">
          <div className="w-full bg-[#317764] text-white flex flex-col gap-2 px-6 py-8 rounded-[10px]">
            <div className="flex justify-between items-start">
              <h4 className="text-lg md:text-xl font-bold">
                How can I rent a car from your website?
              </h4>
              <ExternalLink className="w-5 h-5 flex-shrink-0" />
            </div>
            <p className="text-sm md:text-base">
              Renting a car is quick and easy. Search, choose your car,
              and book online in minutes. Pay securely.
            </p>
          </div>

          <div>
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-[#E6E6E6] py-3 px-5 mb-5 rounded-[10px] flex justify-between items-center hover:bg-[#DADADA] transition"
              >
                <h4 className="text-base md:text-lg font-semibold">{faq}</h4>
                <ExternalLink className="w-5 h-5 text-[#317764]" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


export default HelpSection;

