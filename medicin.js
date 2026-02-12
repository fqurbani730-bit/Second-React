const medicines = [
  {
    icon: "fa-solid fa-pills",
    title: "Paracetamol",
    img: "/assets/para.jpg",
    price: "$2 / pack",

    features: [
      { text: "Fever Reducer", available: true },
      { text: "Pain Relief", available: true },
      { text: "Prescription Required", available: false },
    ],
  },
  {
    icon: "fa-solid fa-capsules",
    title: "Amoxicillin",
    img: "/assets/amo.jpg",
    price: "$5 / pack",
    features: [
      { text: "Antibiotic", available: true },
      { text: "Treat Infections", available: true },
      { text: "Prescription Required", available: true },
    ],
  },
  {
    icon: "fa-solid fa-syringe",
    title: "Insulin",
    img: "/assets/insulin.jpg",
    price: "$20 / vial",
    features: [
      { text: "Diabetes Control", available: true },
      { text: "Injectable", available: true },
      { text: "Prescription Required", available: true },
    ],
  },
  {
    icon: "fa-solid fa-capsules",
    title: "Ibuprofen",
    img: "/assets/ibu.jpg",
    price: "$3 / pack",
    features: [
      { text: "Pain Relief", available: true },
      { text: "Anti-inflammatory", available: true },
      { text: "Prescription Required", available: false },
    ],
  },
  {
    icon: "fa-solid fa-pills",
    title: "Cetirizine",
    img: "/assets/cetr.jpg",
    price: "$4 / pack",
    features: [
      { text: "Allergy Relief", available: true },
      { text: "Non-Drowsy", available: true },
      { text: "Prescription Required", available: false },
    ],
  },
  {
    icon: "fa-solid fa-syringe",
    title: "Vitamin B12 Injection",
    img: "/assets/B12.jpg",
    price: "$15 / vial",
    features: [
      { text: "Energy Boost", available: true },
      { text: "Injectable", available: true },
      { text: "Prescription Required", available: true },
    ],
  },
  {
    icon: "fa-solid fa-capsules",
    title: "Metformin",
    img: "/assets/metformin.jpg",
    price: "$10 / pack",
    features: [
      { text: "Diabetes Control", available: true },
      { text: "Oral Tablet", available: true },
      { text: "Prescription Required", available: true },
    ],
  },
  {
    icon: "fa-solid fa-pills",
    title: "Aspirin",
    img: "/assets/asp.jpg",
    price: "$2 / pack",
    features: [
      { text: "Pain Relief", available: true },
      { text: "Blood Thinner", available: true },
      { text: "Prescription Required", available: false },
    ],
  },
  {
    icon: "fa-solid fa-syringe",
    title: "Flu Vaccine",
    img: "/assets/vaccin.jpg",
    price: "$25 / dose",
    features: [
      { text: "Prevents Flu", available: true },
      { text: "Injectable", available: true },
      { text: "Prescription Required", available: false },
    ],
  },
  {
    icon: "fa-solid fa-capsules",
    title: "Omeprazole",
    img: "/assets/ome.jpg",
    price: "$6 / pack",
    features: [
      { text: "Acid Reflux Relief", available: true },
      { text: "Oral Tablet", available: true },
      { text: "Prescription Required", available: false },
    ],
  },
  {
    icon: "fa-solid fa-pills",
    title: "Loratadine",
    img: "/assets/lutra.jpg",
    price: "$3 / pack",
    features: [
      { text: "Allergy Relief", available: true },
      { text: "Non-Drowsy", available: true },
      { text: "Prescription Required", available: false },
    ],
  },
  {
    icon: "fa-solid fa-syringe",
    title: "Hepatitis B Vaccine",
    img: "/assets/hbv.jpg",
    price: "$30 / dose",
    features: [
      { text: "Prevents Hepatitis B", available: true },
      { text: "Injectable", available: true },
      { text: "Prescription Required", available: false },
    ],
  },
];

export function Medicin() {
  return (
    <div className="general">
      <h1>The List Of Drugs</h1>
      <div className="carts">
        <div className="contents">
          {medicines.map((e) => {
            return <Features data={e} />;
          })}
        </div>
      </div>
    </div>
  );
}
function Features({ data }) {
  // console.log(data);
  return (
    <div className="medi">
      <h2>
        <span>
          <i className={data.icon}></i>
        </span>
        {data.title}
      </h2>
      <div>
        <img src={data.img} />
      </div>
      <span className="span">{data.price}</span>

      <div>
        {data.features.map((e) => {
          // console.log(e);
          return <p>{e.text}</p>;
        })}
      </div>
    </div>
  );
}
