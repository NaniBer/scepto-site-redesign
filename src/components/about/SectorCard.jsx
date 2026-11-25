import { Link } from "react-router-dom";
import Reveal from "../Reveal";
import { sectorPath } from "../../data/aboutMenu.js";

export default function SectorCard({ sector, image, index }) {
  return (
    <Reveal delay={index * 90} className="h-full">
      <Link to={sectorPath(sector)} className="product-card h-full group">
        <div className="aspect-[4/3] bg-tile relative overflow-hidden">
          {image && (
            <img src={image} alt="" loading="lazy" className="product-img absolute inset-0 w-full h-full object-contain p-[9%]" />
          )}
          <span className="chip-amber absolute top-4 left-4">{sector.tag}</span>
        </div>
        <div className="p-6 flex flex-col flex-1">
          <h2 className="font-display font-semibold text-2xl tracking-tight">{sector.sector}</h2>
          <p className="text-sm font-light text-mistlight mt-2 leading-relaxed flex-1">{sector.desc}</p>
          <span className="card-cta mt-5 pt-4 border-t border-linelight">
            Explore <span className="btn-arrow">→</span>
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
