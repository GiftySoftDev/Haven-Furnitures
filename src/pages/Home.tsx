import { useNavigate } from "react-router-dom";
import Header from "../components/home/Header";
import Banner from "../components/home/Banner";
import Categories from "../components/home/Categories";
import MostPopular from "../components/home/MostPopular";
import { useStore } from "../store";

const Home = () => {
  const navigate = useNavigate();
  const { add } = useStore();
  return (
    <div className="min-h-full bg-[#F2F2F2] px-5 pt-10 pb-28">
      <Header onSearchClick={() => navigate("/shop")} />
      <Banner onShopNow={() => navigate("/shop")} />
      <Categories onSeeMore={() => navigate("/shop")} />
      <MostPopular onAddToCart={(p) => add(p.id, "Grey")} />
    </div>
  );
};

export default Home;
