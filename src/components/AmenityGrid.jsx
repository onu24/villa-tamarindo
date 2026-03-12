import { Wifi, Wind, Utensils, Tv, Waves, Flame, Wine, ShieldCheck, Shirt, Bed, Umbrella, Car, ChefHat, Dumbbell, Camera, ThermometerSun } from 'lucide-react';
import './AmenityGrid.css';

const iconMap = { Wifi, Wind, Utensils, Tv, Waves, Flame, Wine, ShieldCheck, Shirt, Bed, Umbrella, Car, ChefHat, Dumbbell, Camera, ThermometerSun };

function AmenityItem({ icon, name }) {
  const Icon = iconMap[icon] || Bed;
  return (
    <div className="amenity-item">
      <Icon size={20} />
      <span>{name}</span>
    </div>
  );
}

export default function AmenityGrid({ amenities }) {
  return (
    <div className="amenities-grid">
      {amenities.map((a, i) => (
        <AmenityItem key={i} {...a} />
      ))}
    </div>
  );
}
