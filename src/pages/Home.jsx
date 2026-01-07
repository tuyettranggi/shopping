import CategorySection from "../components/CategorySection";
import Hero from "../components/Hero";
import { products } from "../data/products";

function Home({ onAddToCart }) {
  return (
    <>
      <Hero />

      <div className="container">
        <CategorySection
          title="Hoa Sinh Nhật"
          products={products.birthday.slice(0, 4)}
          link="/birthday"
          onAddToCart={onAddToCart}
        />

        <CategorySection
          title="Hoa Khai Trương"
          products={products.opening.slice(0, 4)}
          link="/opening"
          onAddToCart={onAddToCart}
        />

        <CategorySection
          title="Hoa Tốt Nghiệp"
          products={products.graduation.slice(0, 4)}
          link="/graduation"
          onAddToCart={onAddToCart}
        />

        <CategorySection
          title="Hoa Sáp"
          products={products.soap.slice(0, 4)}
          link="/soap"
          onAddToCart={onAddToCart}
        />

        <CategorySection
          title="Hoa Sự Kiện"
          products={products.event.slice(0, 4)}
          link="/event"
          onAddToCart={onAddToCart}
        />
      </div>
    </>
  );
}

export default Home;
