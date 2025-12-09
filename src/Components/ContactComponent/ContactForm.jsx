import React from "react";
import "./contact.css";

const ContactForm = () => {
  // ------- Form Submit Handler -------
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      nom: e.target.nom.value,
      prenom: e.target.prenom.value,
      email: e.target.email.value,
      telephone: e.target.telephone.value,
      societe: e.target.societe.value,
      fonction: e.target.fonction.value,
      urgence: e.target.urgence.value,
      budget: e.target.budget.value,
      message: e.target.message.value,
      accepted: e.target.accepted.checked,
    };

    console.log("Form Data:", formData);

    e.target.reset();
  };

  return (
    <section className="mt-20">
      <main className="container font-montserrat">
        <article className="w-[90%] m-auto relative p-10">
          <div className="absolute inset-0 bg-hash-pattern -z-10"></div>
          <section className="bg-white p-8">
            <form
              onSubmit={handleSubmit}
              className="max-w-5xl mx-auto space-y-10"
            >
              {/* ---------------------- Me concernant ---------------------- */}
              <header>
                <h2 className="font-extrabold text-2xl">Me concernant...</h2>
              </header>

              <fieldset className="grid md:grid-cols-3 gap-6 border-none p-0">
                <input
                  name="nom"
                  type="text"
                  className="w-full border-b border-gray-300 focus:outline-none py-1"
                  placeholder="Nom"
                  required
                />
                <input
                  name="prenom"
                  type="text"
                  className="w-full border-b border-gray-300 focus:outline-none py-1"
                  placeholder="Prénom"
                  required
                />
                <input
                  name="email"
                  type="email"
                  className="w-full border-b border-gray-300 focus:outline-none py-1"
                  placeholder="Email"
                  required
                />
              </fieldset>

              <fieldset className="grid md:grid-cols-3 gap-6 border-none p-0">
                <input
                  name="telephone"
                  type="tel"
                  className="w-full border-b border-gray-300 focus:outline-none py-1"
                  placeholder="Téléphone"
                />
                <input
                  name="societe"
                  type="text"
                  className="w-full border-b border-gray-300 focus:outline-none py-1"
                  placeholder="Société"
                  required
                />
                <input
                  name="fonction"
                  type="text"
                  className="w-full border-b border-gray-300 focus:outline-none py-1"
                  placeholder="Fonction"
                />
              </fieldset>

              {/* ---------------------- Projet ---------------------- */}
              <header>
                <h2 className="font-extrabold text-2xl">Mon projet...</h2>
              </header>

              <fieldset className="grid md:grid-cols-2 gap-6 border-none p-0">
                <select
                  name="urgence"
                  className="w-full border-b border-gray-300 bg-transparent focus:outline-none py-1"
                >
                  <option>C'était pour hier</option>
                  <option>Dans une semaine</option>
                  <option>Dans un mois</option>
                </select>

                <select
                  name="budget"
                  className="w-full border-b border-gray-300 bg-transparent focus:outline-none py-1"
                >
                  <option>Moins de 5 000€</option>
                  <option>5 000€ – 10 000€</option>
                  <option>10 000€ – 20 000€</option>
                </select>
              </fieldset>

              {/* ---------------------- Message ---------------------- */}
              <header>
                <h2 className="font-extrabold text-2xl">Mon message...</h2>
              </header>

              <fieldset className="border-none p-0">
                <textarea
                  name="message"
                  placeholder="Décrivez votre besoin..."
                  className="w-full border-b border-gray-300 rounded-md p-2 focus:outline-none"
                ></textarea>
              </fieldset>

              {/* ---------------------- Checkbox ---------------------- */}
              <fieldset className="flex items-start space-x-2 text-sm border-none p-0">
                <input name="accepted" type="checkbox" className="mt-1" />
                <label>
                  En validant ce formulaire, vous confirmez avoir pris
                  connaissance de notre{" "}
                  <span className="underline cursor-pointer">
                    Politique de confidentialité
                  </span>
                  .
                </label>
              </fieldset>

              {/* ---------------------- Submit Button ---------------------- */}
              <button
                type="submit"
                className="px-6 py-3 bg-black text-white rounded-full active:scale-95 transition"
              >
                Envoyer votre message
              </button>
            </form>
          </section>
        </article>
      </main>
    </section>
  );
};

export default ContactForm;
