export type Equipment = {
  id: number;
  name: string;
  type: 'camera' | 'laptop' | 'sensor' | 'projector';
  status: 'available' | 'borrowed' | 'repair';
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'Sony Alpha A7 III', type: 'camera', status: 'available', pricePerDay: 800, year: 2564 },
  { id: 2, name: 'MacBook Pro 14 M3', type: 'laptop', status: 'borrowed', pricePerDay: 1200, year: 2567 },
  { id: 3, name: 'DHT22 Temp Sensor Kit', type: 'sensor', status: 'available', pricePerDay: 50, year: 2565 },
  { id: 4, name: 'Epson EB-X51 Projector', type: 'projector', status: 'available', pricePerDay: 500, year: 2563 },
  { id: 5, name: 'Canon EOS R6', type: 'camera', status: 'repair', pricePerDay: 950, year: 2565 },
  { id: 6, name: 'Dell XPS 15', type: 'laptop', status: 'available', pricePerDay: 1000, year: 2566 },
  { id: 7, name: 'Ultrasonic HC-SR04 Pack', type: 'sensor', status: 'available', pricePerDay: 40, year: 2564 },
  { id: 8, name: 'BenQ TH685P Gaming Projector', type: 'projector', status: 'borrowed', pricePerDay: 650, year: 2566 },
  { id: 9, name: 'Lenovo ThinkPad X1 Carbon', type: 'laptop', status: 'available', pricePerDay: 900, year: 2565 },
  { id: 10, name: 'LiDAR TF-Luna Sensor', type: 'sensor', status: 'repair', pricePerDay: 150, year: 2568 },
];