import { memo } from "react";
import Card from "./Card";

const cards = [
  {
    title: "Web Development",
    description: "Build responsive and modern websites using React and Tailwind CSS.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600",
  },
  {
    title: "UI Design",
    description: "Design attractive user interfaces with clean layouts and components.",
    image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=600",
  },
  {
    title: "JavaScript",
    description: "Master JavaScript concepts and build interactive applications.",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600",
  },
  {
    title: "ReactJS",
    description: "Create reusable components and scalable front-end applications.",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600",
  },
  {
    title: "Tailwind CSS",
    description: "Develop beautiful responsive layouts with utility-first CSS.",
    image: "https://images.unsplash.com/photo-1509395176047-4a66953fd231?w=600",
  },
  {
    title: "Performance",
    description: "Optimize React applications using memoization and best practices.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600",
  },
];

function CardSection() {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
  <h2 className="text-4xl font-bold">
    Our Services
  </h2>

  <p className="text-gray-600 mt-3">
    Explore what you can build with React and Tailwind CSS.
  </p>
</div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <Card
              key={index}
              title={card.title}
              description={card.description}
              image={card.image}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default memo(CardSection);