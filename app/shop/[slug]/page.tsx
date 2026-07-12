import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Check, Shield, Battery, Zap, Info, ArrowLeft, Star } from 'lucide-react';
import { notFound } from 'next/navigation';
import { ProductImageGallery } from '@/components/ui/ProductImageGallery';

// Mock data fetcher
async function getProduct(slug: string) {
  const products = {
      'happyrun-electric-dirt-bike-g300-pro': {
        id: '1',
        title: 'HappyRun G300 Pro Electric Dirt Bike',
        slug: 'happyrun-electric-dirt-bike-g300-pro',
        price: 1183,
        category: 'Adult / Off-Road',
        image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G300Pro-Black.jpg?v=1783506718',
        images: ['https://www.happyrunsports.com/cdn/shop/files/1000-G300Pro-Black.jpg?v=1783506718', 'https://www.happyrunsports.com/cdn/shop/files/happyrun-g300pro-electric-dirt-bike_1.jpg?v=1775823505', 'https://www.happyrunsports.com/cdn/shop/files/1000-G300Pro-Orange_400x.jpg?v=1783506718', 'https://www.happyrunsports.com/cdn/shop/files/1000-G300Pro-Blue_400x.jpg?v=1783506718', 'https://www.happyrunsports.com/cdn/shop/files/1000-G300Pro-Camo_400x.jpg?v=1783506718', 'https://www.happyrunsports.com/cdn/shop/files/1000x1000-G300Pro-8_400x.jpg?v=1782803614'],
        description: 'The HappyRun G300 Pro is the speed champion in the adult off-road segment. Equipped with a 72V hub-drive motor pumping out a peak 6500W of power, it clocks up to 50 mph top speeds and up to 70 miles of range. Outfitted with inverted front forks and air-spring rear shock absorbers for supreme handling.',
        specs: [
          { label: 'Peak Power', value: '6500W' },
          { label: 'Range', value: 'Up to 70 miles' },
          { label: 'Top Speed', value: '50 mph' },
          { label: 'Battery', value: '72V 30Ah' },
          { label: 'Motor Type', value: 'Hub-drive' },
          { label: 'Max Load', value: '350 lbs' },
          { label: 'Charge Time', value: '2.5 hours' },
        ]
      },
      'happyrun-f18-electric-dirt-bike-with-mid-drive-for-teens-adults': {
        id: '2',
        title: 'HappyRun F18 Mid-Drive Electric Dirt Bike',
        slug: 'happyrun-f18-electric-dirt-bike-with-mid-drive-for-teens-adults',
        price: 748,
        category: 'Adult / Off-Road',
        image: 'https://www.happyrunsports.com/cdn/shop/files/f18_dirt_bike_38_c38d9551-b4be-48ba-9f1b-38cde8818b6f.jpg?v=1782986153',
        images: ['https://www.happyrunsports.com/cdn/shop/files/f18_dirt_bike_38_c38d9551-b4be-48ba-9f1b-38cde8818b6f.jpg?v=1782986153', 'https://www.happyrunsports.com/cdn/shop/files/F18-dirt-bike-7.jpg?v=1778311053', 'https://www.happyrunsports.com/cdn/shop/files/f18_dirt_bike_2.jpg?v=1780294585'],
        description: 'Torque first. The F18 is a raw, high-climbing workhorse powered by a mid-drive 6000W peak motor. Generating a staggering 245 N·m of peak torque, it allows riders to confidently take on the steepest hills and muddy trails. Features 3-speed gearing and an approachable 26.5" seat height.',
        specs: [
          { label: 'Peak Power', value: '6000W' },
          { label: 'Range', value: 'Up to 60 miles' },
          { label: 'Top Speed', value: '46 mph' },
          { label: 'Battery', value: '60V 30Ah' },
          { label: 'Motor Type', value: 'Mid-drive' },
          { label: 'Max Load', value: '300 lbs' },
          { label: 'Charge Time', value: '2.5 hours' },
        ]
      },
      'happyrun-4500w-electric-dirt-bike-g18-pro': {
        id: '4',
        title: 'HappyRun G18 Pro 4500W Electric Dirt Bike',
        slug: 'happyrun-4500w-electric-dirt-bike-g18-pro',
        price: 740,
        category: 'Adult / Off-Road',
        image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G18Pro.jpg?v=1783505569',
        images: ['https://www.happyrunsports.com/cdn/shop/files/1000-G18Pro.jpg?v=1783505569', 'https://www.happyrunsports.com/cdn/shop/files/G18pro-dirt-bike_16.jpg?v=1775039658'],
        description: 'Range first. Perfect for long-range explorers, the G18 Pro features a robust 60V 35Ah battery that supplies up to 75 miles of trail riding on a single charge. Powered by a 4500W peak hub-drive motor with five mode adjustments (10-38 mph) for custom tailorable power.',
        specs: [
          { label: 'Peak Power', value: '4500W' },
          { label: 'Range', value: 'Up to 75 miles' },
          { label: 'Top Speed', value: '38 mph' },
          { label: 'Battery', value: '60V 35Ah' },
          { label: 'Motor Type', value: 'Hub-drive' },
          { label: 'Max Load', value: '350 lbs' },
          { label: 'Charge Time', value: '3 hours' },
        ]
      },
      'happyrun-electric-dirt-bike-g300-se': {
        id: '5',
        title: 'HappyRun G300 SE Electric Mini Dirt Bike',
        slug: 'happyrun-electric-dirt-bike-g300-se',
        price: 495,
        category: 'Kids / Off-Road',
        image: 'https://www.happyrunsports.com/cdn/shop/files/G300SE.jpg?v=1775038648',
        images: ['https://www.happyrunsports.com/cdn/shop/files/G300SE.jpg?v=1775038648', 'https://www.happyrunsports.com/cdn/shop/files/1000-G300SE-mini-dirt-bike.jpg?v=1775038648', 'https://www.happyrunsports.com/cdn/shop/files/1000-G300SE-dirt_400x.jpg?v=1775038648', 'https://www.happyrunsports.com/cdn/shop/files/1000-G300SE-blue_400x.jpg?v=1775038648', 'https://www.happyrunsports.com/cdn/shop/files/1000-G300SE-camo_400x.jpg?v=1775038648'],
        description: 'Designed for kids, teenagers, and mini bike fans. The G300 SE is a nimble, battery-powered mid-drive mini quad dirt bike offering a peak of 4500W, a responsive twist-throttle, up to 36 mph, and a range of up to 45 miles.',
        specs: [
          { label: 'Peak Power', value: '4500W' },
          { label: 'Range', value: 'Up to 45 miles' },
          { label: 'Top Speed', value: '36 mph' },
          { label: 'Battery', value: '48V 15Ah' },
          { label: 'Motor Type', value: 'Mid-drive' },
          { label: 'Max Load', value: '330 lbs' },
          { label: 'Charge Time', value: '2.5 hours' },
        ]
      },
      'g300se-ultra-electric-dirt-bike': {
        id: '6',
        title: 'HappyRun G300 SE Ultra Electric Dirt Bike',
        slug: 'g300se-ultra-electric-dirt-bike',
        price: 999,
        category: 'Adult / Off-Road',
        image: 'https://www.happyrunsports.com/cdn/shop/files/G300SE-Ultra-electric-bike.jpg?v=1775038271',
        images: ['https://www.happyrunsports.com/cdn/shop/files/G300SE-Ultra-electric-bike.jpg?v=1775038271', 'https://www.happyrunsports.com/cdn/shop/files/G300SE-Ultra-electric-bike_11_7c4c1681-00c5-4684-a8fb-aaeb5a695322.jpg?v=1775630838'],
        description: 'An absolute rocket in a compact frame. The G300 SE Ultra features an up-powered 6000W peak mid-drive motor system, taking the bike up to 44 mph top speed with a generous 65 miles of trail riding. Perfect for intermediate and experienced trail blazers.',
        specs: [
          { label: 'Peak Power', value: '6000W' },
          { label: 'Range', value: 'Up to 65 miles' },
          { label: 'Top Speed', value: '44 mph' },
          { label: 'Battery', value: '60V 20Ah' },
          { label: 'Motor Type', value: 'Mid-drive' },
          { label: 'Max Load', value: '350 lbs' },
          { label: 'Charge Time', value: '2.5 hours' },
        ]
      },
      'brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-19-16': {
        id: '7',
        title: 'BRZ Neon Thunder Pro 72v 5000w Electric Dirt Bike 19/16"',
        slug: 'brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-19-16',
        price: 1599,
        category: 'Adult / Off-Road',
        image: 'https://quad-warehouse.com/cdn/shop/files/brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-1916-quad-warehouse-8346987.jpg?v=1753820233',
        images: ['https://quad-warehouse.com/cdn/shop/files/brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-1916-quad-warehouse-8346987.jpg?v=1753820233', 'https://quad-warehouse.com/cdn/shop/files/brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-1916-quad-warehouse-4623384.jpg?v=1753820233', 'https://quad-warehouse.com/cdn/shop/files/brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-1916-quad-warehouse-8419478.jpg?v=1753820235', 'https://quad-warehouse.com/cdn/shop/files/brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-1916-quad-warehouse-5046841.jpg?v=1776162791', 'https://quad-warehouse.com/cdn/shop/files/brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-1916-quad-warehouse-2067239.jpg?v=1776162791', 'https://quad-warehouse.com/cdn/shop/files/brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-1916-quad-warehouse-9921356.jpg?v=1776162791'],
        description: 'The BRZ Neon Thunder Pro 72V is designed for off-road enthusiasts who crave speed, power, and control. With its top-tier motor, extended range, and rugged build, it\'s built to conquer any terrain. Whether you\'re hitting the dirt tracks or cruising through trails, this electric dirt bike is your ultimate ride. Don’t miss out – the Neon Thunder Pro is in stock and ready for immediate dispatch. Order yours today and experience the thrill of pure electric power!',
        specs: [
          { label: 'Peak Power', value: '5000W' },
          { label: 'Battery', value: '72V' },
          { label: 'Wheels', value: '19/16" Wheels' },
          { label: 'Status', value: 'Immediate Dispatch' },
        ]
      },
      'brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-17-14': {
        id: '8',
        title: 'BRZ Neon Thunder Pro 72v 5000w Electric Dirt Bike 17/14"',
        slug: 'brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-17-14',
        price: 1439,
        category: 'Adult / Off-Road',
        image: 'https://quad-warehouse.com/cdn/shop/files/brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-1714-quad-warehouse-8592356.jpg?v=1753820218',
        images: ['https://quad-warehouse.com/cdn/shop/files/brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-1714-quad-warehouse-8592356.jpg?v=1753820218', 'https://quad-warehouse.com/cdn/shop/files/brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-1714-quad-warehouse-4368706.jpg?v=1753820218', 'https://quad-warehouse.com/cdn/shop/files/brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-1714-quad-warehouse-3916778.jpg?v=1753820219', 'https://quad-warehouse.com/cdn/shop/files/brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-1714-quad-warehouse-1562110.jpg?v=1776426704', 'https://quad-warehouse.com/cdn/shop/files/brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-1714-quad-warehouse-8749955.jpg?v=1776426704', 'https://quad-warehouse.com/cdn/shop/files/brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-1714-quad-warehouse-2105176.jpg?v=1776426704'],
        description: 'The BRZ Neon Thunder Pro 72V is designed for off-road enthusiasts who crave speed, power, and control. With its top-tier motor, extended range, and rugged build, it\'s built to conquer any terrain. Whether you\'re hitting the dirt tracks or cruising through trails, this electric dirt bike is your ultimate ride. Don’t miss out – the Neon Thunder Pro is in stock and ready for immediate dispatch. Order yours today and experience the thrill of pure electric power!',
        specs: [
          { label: 'Peak Power', value: '5000W' },
          { label: 'Battery', value: '72V' },
          { label: 'Wheels', value: '17/14" Wheels' },
          { label: 'Status', value: 'Immediate Dispatch' },
        ]
      },
      'neon-titan-x-the-next-level-junior-60v-2000w-electric-dirt-bike-p598671887': {
        id: '9',
        title: 'Neon Titan X: The Next-Level Junior 60V 2000W Electric Dirt Bike',
        slug: 'neon-titan-x-the-next-level-junior-60v-2000w-electric-dirt-bike-p598671887',
        price: 959,
        category: 'Kids / Off-Road',
        image: 'https://quad-warehouse.com/cdn/shop/files/neon-titan-x-the-next-level-junior-60v-2000w-electric-dirt-bike-quad-warehouse-5974147.jpg?v=1753820230',
        images: ['https://quad-warehouse.com/cdn/shop/files/neon-titan-x-the-next-level-junior-60v-2000w-electric-dirt-bike-quad-warehouse-5974147.jpg?v=1753820230', 'https://quad-warehouse.com/cdn/shop/files/neon-titan-x-the-next-level-junior-60v-2000w-electric-dirt-bike-quad-warehouse-9133959.png?v=1753820231', 'https://quad-warehouse.com/cdn/shop/files/neon-titan-x-the-next-level-junior-60v-2000w-electric-dirt-bike-quad-warehouse-2424516.jpg?v=1753820231', 'https://quad-warehouse.com/cdn/shop/files/neon-titan-x-the-next-level-junior-60v-2000w-electric-dirt-bike-quad-warehouse-7059351.png?v=1757431991', 'https://quad-warehouse.com/cdn/shop/files/neon-titan-x-the-next-level-junior-60v-2000w-electric-dirt-bike-quad-warehouse-5605883.jpg?v=1757431991'],
        description: 'Introducing the Neon Titan X: The Next-Level Junior Electric Dirt Bike Adventure! Unleash the future of off-road biking with a masterpiece that defines the ultimate blend of power, control, and design. Welcome to an upgraded thrill ride tailor-made for the modern-day junior explorer! Powered by an advanced 2000W brushless motor, supported by an astounding 20Ah lithium battery. Every ride is a promise of extended, electrifying excitement!',
        specs: [
          { label: 'Peak Power', value: '2000W' },
          { label: 'Battery', value: '60V 20Ah' },
          { label: 'Motor Type', value: 'Brushless' },
          { label: 'Wheels', value: '14"/12" Front/Rear' },
        ]
      },
      'junior-adult-brz-racing-pro-125cc-manual-dirt-bike-17-14-big-wheel-p462759872': {
        id: '10',
        title: 'Junior/Adult BRZ Racing Pro 125cc Manual Dirt Bike 17/14” Big Wheel',
        slug: 'junior-adult-brz-racing-pro-125cc-manual-dirt-bike-17-14-big-wheel-p462759872',
        price: 719,
        category: 'Adult / Off-Road',
        image: 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-125cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-1233381.jpg?v=1753820244',
        images: ['https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-125cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-1233381.jpg?v=1753820244', 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-125cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-4021987.jpg?v=1753820247', 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-125cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-8890549.jpg?v=1753820247', 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-125cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-7555032.jpg?v=1753820247', 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-125cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-6047584.jpg?v=1753820278'],
        description: 'The BRZ 125cc Dirt Bike - Redefining Power and Reliability. Introducing the BRZ 125cc Dirt Bike, a marvel of power, design, and innovation. We\'ve worked hand in hand with our manufacturers to develop the ultimate junior/adult dirt bike that\'s not for the faint-hearted. Packed with top-tier features and ready to conquer any terrain, the BRZ 125cc promises thrills like no other.',
        specs: [
          { label: 'Engine', value: '125cc YX Brand' },
          { label: 'Type', value: 'Manual Petrol' },
          { label: 'Wheels', value: '17/14” Big Wheel' },
          { label: 'Carburetor', value: 'Mikuni Upgrade' },
        ]
      },
      'junior-adult-brz-racing-pro-140cc-manual-dirt-bike-17-14-big-wheel-p394616766': {
        id: '11',
        title: 'Junior/Adult BRZ Racing Pro 140cc Manual Dirt Bike 17/14" Big Wheel',
        slug: 'junior-adult-brz-racing-pro-140cc-manual-dirt-bike-17-14-big-wheel-p394616766',
        price: 799,
        category: 'Adult / Off-Road',
        image: 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-140cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-6484299.png?v=1753820251',
        images: ['https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-140cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-6484299.png?v=1753820251', 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-140cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-1722179.jpg?v=1753820250', 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-140cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-2038480.jpg?v=1753820252', 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-140cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-3339453.jpg?v=1753820251', 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-140cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-5040340.jpg?v=1753820251'],
        description: 'BRZ 140cc Racing Pro Dirt Bike - Unleash the Monster Within. Get ready to rumble with the BRZ 140cc Racing Pro Dirt Bike - a fresh and unique entry in the world of dirt bikes. Boasting a monster specification, this dirt bike is built to deliver adrenaline-pumping speed, unparalleled reliability, and top-notch quality. Prepare yourself for the ride of your life! BRZ is recognized as the leading Pit Bike supplier globally for a reason - we create machines that embody quality, value for money, and loads of fun. The BRZ is no exception. It\'s designed to offer superior value for money, making high-speed, high-quality dirt biking accessible to all.',
        specs: [
          { label: 'Engine', value: '140cc YX Brand' },
          { label: 'Type', value: 'Manual Petrol' },
          { label: 'Wheels', value: '17/14" Big Wheel' },
        ]
      },
      'brz-adult-racing-pro-250cc-19-16-big-wheel-dirt-bike-p691368254': {
        id: '12',
        title: 'BRZ Adult Racing Pro 250cc 19/16" Big Wheel Dirt Bike',
        slug: 'brz-adult-racing-pro-250cc-19-16-big-wheel-dirt-bike-p691368254',
        price: 1279,
        category: 'Adult / Off-Road',
        image: 'https://quad-warehouse.com/cdn/shop/files/brz-adult-racing-pro-250cc-1916-big-wheel-dirt-bike-quad-warehouse-9890898.png?v=1753820229',
        images: ['https://quad-warehouse.com/cdn/shop/files/brz-adult-racing-pro-250cc-1916-big-wheel-dirt-bike-quad-warehouse-9890898.png?v=1753820229', 'https://quad-warehouse.com/cdn/shop/files/brz-adult-racing-pro-250cc-1916-big-wheel-dirt-bike-quad-warehouse-7381011.png?v=1753820231', 'https://quad-warehouse.com/cdn/shop/files/brz-adult-racing-pro-250cc-1916-big-wheel-dirt-bike-quad-warehouse-8427236.png?v=1753820230', 'https://quad-warehouse.com/cdn/shop/files/brz-adult-racing-pro-250cc-1916-big-wheel-dirt-bike-quad-warehouse-8579326.png?v=1753820230', 'https://quad-warehouse.com/cdn/shop/files/brz-adult-racing-pro-250cc-1916-big-wheel-dirt-bike-quad-warehouse-9203284.png?v=1753820232'],
        description: 'Experience ultimate performance with the BRZ Adult Racing Pro 250cc Dirt Bike. Equipped with 19/16" wheels, an electric start, kick start, and a high-strength double cradle steel frame. Now available in Neon Green & Blue. Enjoy free UK delivery and a 6 month manufacturer\'s warranty.',
        specs: [
          { label: 'Engine', value: '250cc' },
          { label: 'Type', value: 'Manual Petrol' },
          { label: 'Wheels', value: '19/16" Big Wheel' },
          { label: 'Starter', value: 'Electric / Kick' },
        ]
      },
      'brz-125cc-racing-team-manual-pit-bike-14-12-p506960978': {
        id: '13',
        title: 'BRZ 125cc Racing Team Manual Pit Bike 14/12"',
        slug: 'brz-125cc-racing-team-manual-pit-bike-14-12-p506960978',
        price: 639,
        category: 'Kids / Off-Road',
        image: 'https://quad-warehouse.com/cdn/shop/files/brz-125cc-racing-team-manual-pit-bike-1412-quad-warehouse-9807952.jpg?v=1753820251',
        images: ['https://quad-warehouse.com/cdn/shop/files/brz-125cc-racing-team-manual-pit-bike-1412-quad-warehouse-9807952.jpg?v=1753820251', 'https://quad-warehouse.com/cdn/shop/files/brz-125cc-racing-team-manual-pit-bike-1412-quad-warehouse-8373216.jpg?v=1753820250', 'https://quad-warehouse.com/cdn/shop/files/brz-125cc-racing-team-manual-pit-bike-1412-quad-warehouse-3547659.jpg?v=1753820252', 'https://quad-warehouse.com/cdn/shop/files/brz-125cc-racing-team-manual-pit-bike-1412-quad-warehouse-9859250.jpg?v=1753820254', 'https://quad-warehouse.com/cdn/shop/files/brz-125cc-racing-team-manual-pit-bike-1412-quad-warehouse-7264027.jpg?v=1753820253'],
        description: 'The BRZ 125cc Pit Bike - Designed for the Daredevil in You! Unleash your inner thrill-seeker with the BRZ 125cc Pit Bike - a bike that embodies performance, reliability, and endurance. Carefully crafted with direct input from our manufacturers, this is the perfect pit bike for juniors who are ready to up their game. The heart of this high-performing bike is a 125cc Leading YX brand engine. With a Mikuni Carburetor upgrade, this bike ensures impressive throttle response and excellent fuel efficiency. This bike is all about power and prowess.',
        specs: [
          { label: 'Engine', value: '125cc YX Brand' },
          { label: 'Type', value: 'Manual Petrol' },
          { label: 'Wheels', value: '14/12" Wheels' },
          { label: 'Carburetor', value: 'Mikuni Upgrade' },
        ]
      },
      'junior-adult-brz-racing-pro-160cc-manual-dirt-bike-17-14-big-wheel-p690264002': {
        id: '14',
        title: 'Junior/Adult BRZ Racing Pro 160cc Manual Dirt Bike 17/14" Big Wheel',
        slug: 'junior-adult-brz-racing-pro-160cc-manual-dirt-bike-17-14-big-wheel-p690264002',
        price: 879,
        category: 'Adult / Off-Road',
        image: 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-160cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-3105711.jpg?v=1753820227',
        images: ['https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-160cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-3105711.jpg?v=1753820227', 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-160cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-3684046.jpg?v=1753820226', 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-160cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-9855524.jpg?v=1753820226', 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-160cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-4654887.jpg?v=1753820227', 'https://quad-warehouse.com/cdn/shop/files/junioradult-brz-racing-pro-160cc-manual-dirt-bike-1714-big-wheel-quad-warehouse-5091666.jpg?v=1753820229'],
        description: 'Unleash the thrill of off-road adventures with the BRZ Racing Pro 160cc Manual Dirt Bike. Designed for both juniors and adults, this high-performance bike is equipped with a robust 160cc engine, delivering an exhilarating riding experience across all terrains. The 17/14" big wheels ensure superior stability and control, making it perfect for both novice and seasoned riders. Upgrade your riding experience with the BRZ Racing Pro 160cc Dirt Bike and hit the trails with power and style!',
        specs: [
          { label: 'Engine', value: '160cc' },
          { label: 'Type', value: 'Manual Petrol' },
          { label: 'Wheels', value: '17/14" Big Wheel' },
        ]
      },
      'brz-racoon-pro-84v-60ah-12kw-road-legal-electric-dirt-bike-p677985061': {
        id: '15',
        title: 'BRZ Racoon Pro 84v 60ah 12kw Road Legal Electric Dirt Bike',
        slug: 'brz-racoon-pro-84v-60ah-12kw-road-legal-electric-dirt-bike-p677985061',
        price: 3600,
        category: 'Adult / Off-Road / Road Legal',
        image: 'https://quad-warehouse.com/cdn/shop/files/brz-racoon-pro-84v-60ah-12kw-road-legal-electric-dirt-bike-quad-warehouse-6813340.jpg?v=1753820227',
        images: ['https://quad-warehouse.com/cdn/shop/files/brz-racoon-pro-84v-60ah-12kw-road-legal-electric-dirt-bike-quad-warehouse-6813340.jpg?v=1753820227', 'https://quad-warehouse.com/cdn/shop/files/brz-racoon-pro-84v-60ah-12kw-road-legal-electric-dirt-bike-quad-warehouse-9338089.jpg?v=1753820229', 'https://quad-warehouse.com/cdn/shop/files/brz-racoon-pro-84v-60ah-12kw-road-legal-electric-dirt-bike-quad-warehouse-1428822.jpg?v=1753820230', 'https://quad-warehouse.com/cdn/shop/files/brz-racoon-pro-84v-60ah-12kw-road-legal-electric-dirt-bike-quad-warehouse-1513320.jpg?v=1753820230', 'https://quad-warehouse.com/cdn/shop/files/brz-racoon-pro-84v-60ah-12kw-road-legal-electric-dirt-bike-quad-warehouse-4875228.jpg?v=1753820230'],
        description: 'Road Legal Fun Bike. Experience the thrill of the ride with our state-of-the-art road-legal bike, engineered for both performance and excitement. This bike combines cutting-edge technology with robust design features, ensuring you get the most out of every journey, whether you\'re commuting through the city or exploring rugged trails.',
        specs: [
          { label: 'Peak Power', value: '12kW' },
          { label: 'Battery', value: '84V 60Ah' },
          { label: 'Type', value: 'Road Legal Electric' },
        ]
      },
      'happyrun-g70-pro-dual-motor-dual-battery-electric-cargo-bike': {
        id: '16',
        title: 'HappyRun G70 Pro Dual-Motor Dual-Battery Electric Cargo Bike',
        slug: 'happyrun-g70-pro-dual-motor-dual-battery-electric-cargo-bike',
        price: 1183,
        category: 'Cargo E-bike',
        image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G70Pro-1.jpg?v=1783506157',
        images: ['https://www.happyrunsports.com/cdn/shop/files/1000-G70Pro-1.jpg?v=1783506157', 'https://www.happyrunsports.com/cdn/shop/files/G70pro.jpg?v=1777024064'],
        description: 'The HappyRun G70 Pro dual-motor e cargo bike packs a 5000W peak motor, extended range, and heavy-duty load capacity—ideal for cargo hauling or two riders. Equipped with reinforced frames, extended rear racks, and dual-motor capability. Powered by a 5000W peak motor system, it offers up to 85 miles of long-range transport, standard 330 lbs payload rating, and speed outputs of up to 36 MPH to handle delivery or cargo runs seamlessly.',
        specs: [
          { label: 'Peak Power', value: '5000W' },
          { label: 'Range', value: 'Up to 85 miles' },
          { label: 'Top Speed', value: '36 mph' },
          { label: 'Battery', value: 'Dual Battery (48V)' },
          { label: 'Motor Type', value: 'Dual-Motor Hub' },
          { label: 'Max Load', value: '330 lbs' },
          { label: 'Charge Time', value: '3.5 hours' },
        ],
        variants: [
          { name: 'Without Rear Rack', slug: 'without-rack', price: 1479, image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G70Pro-1.jpg?v=1783506157' },
          { name: 'With Rear Rack', slug: 'with-rack', price: 1499, image: 'https://www.happyrunsports.com/cdn/shop/files/G70pro.jpg?v=1777024064' }
        ]
      },
      'happyrun-g70-dual-battery-fast-electric-cargo-bike': {
        id: '17',
        title: 'HappyRun G70 UL 2849 Certified Dual Battery Fast Electric Cargo Bike',
        slug: 'happyrun-g70-dual-battery-fast-electric-cargo-bike',
        price: 1039,
        category: 'Cargo E-bike',
        image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G70-Black.jpg?v=1783506554',
        images: ['https://www.happyrunsports.com/cdn/shop/files/1000-G70-Black.jpg?v=1783506554', 'https://www.happyrunsports.com/cdn/shop/files/1000-G70-Green.jpg?v=1783506554', 'https://www.happyrunsports.com/cdn/shop/files/1000x1000-G70-4.jpg?v=1775823853', 'https://www.happyrunsports.com/cdn/shop/files/G70-cargo-ebike-happyrun.jpg?v=1775823853', 'https://www.happyrunsports.com/cdn/shop/files/10_0360602b-32d7-4dd2-8e90-eb825182588a.jpg?v=1775823853', 'https://www.happyrunsports.com/cdn/shop/files/11_55a4dc70-48ac-40e6-a564-03269b6272bf.jpg?v=1775823853'],
        description: 'G70 is a powerful 750W peak electric fast cargo bike with 110Nm torque, two batteries, and a long-tail frame built for families, groceries, and utility rides. Safety certified by TUV Rheinland in accordance with UL 2849, the HappyRun G70 represents highly secure engineering coupled with long-range dual battery functionality. Clocking up to 85 miles of range with stable 750W power output, this fat-tire cargo bike ensures robust load hauling up to 330 lbs.',
        specs: [
          { label: 'Peak Power', value: '750W' },
          { label: 'Range', value: 'Up to 85 miles' },
          { label: 'Top Speed', value: '20 mph' },
          { label: 'Battery', value: 'Dual Battery UL-Certified' },
          { label: 'Motor Type', value: 'Hub-drive' },
          { label: 'Max Load', value: '330 lbs' },
          { label: 'Certification', value: 'UL 2849 Certified' },
        ],
        variants: [
          { name: 'Black', slug: 'black', price: 1299, image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G70-Black.jpg?v=1783506554' },
          { name: 'Green', slug: 'green', price: 1299, image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G70-Green.jpg?v=1783506554' }
        ]
      },
      'combo-sale-happyrun-tank-g70-pro': {
        id: '18',
        title: 'Combo Sale - Happyrun Tank G70 Pro (Pack of 2)',
        slug: 'combo-sale-happyrun-tank-g70-pro',
        price: 2318,
        category: 'Cargo E-bike',
        image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G70Pro-X2-1.jpg?v=1783505772',
        images: ['https://www.happyrunsports.com/cdn/shop/files/1000-G70Pro-X2-1.jpg?v=1783505772', 'https://www.happyrunsports.com/cdn/shop/files/G70pro.jpg?v=1777024064'],
        description: 'Get an even better deal when you purchase the G70 Pro Electric Cargo Bike Combo! Double the cargo transport power with this exclusive HappyRun G70 Pro Combo Pack! Get two complete G70 Pro high-power cargo electric bikes, each fitted with complete dual-battery setups, high capacity cargo load ratings, and heavy duty front & rear suspension. Ideal for partners, utility squads, and commercial delivery fleets.',
        specs: [
          { label: 'Quantity', value: '2x Cargo Bikes' },
          { label: 'Peak Power', value: '5000W x2' },
          { label: 'Range', value: 'Up to 85 miles each' },
          { label: 'Top Speed', value: '36 mph' },
          { label: 'Battery System', value: '2x Dual Battery Sets' },
          { label: 'Max Load', value: '330 lbs each' },
        ],
        variants: [
          { name: 'G70 Pro Double Pack', slug: 'pack-of-2', price: 2898, image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G70Pro-X2-1.jpg?v=1783505772' }
        ]
      },
      'happyrun-g60-pro-moped-style-offroad-electric-bike-fat-tire': {
        id: '22',
        title: 'Happyrun Tank G60 Pro Moped Style Offroad Electric Bike',
        slug: 'happyrun-g60-pro-moped-style-offroad-electric-bike-fat-tire',
        price: 799,
        category: 'Off-Road Models',
        image: 'https://www.happyrunsports.com/cdn/shop/files/1000-G60Pro.jpg?v=1783506293',
        images: ['https://www.happyrunsports.com/cdn/shop/files/1000-G60Pro.jpg?v=1783506293', 'https://www.happyrunsports.com/cdn/shop/files/product-happyrun-ebike-g60pro.jpg?v=1775824058'],
        description: 'The Tank G60 Pro is a moped-style fat tire electric bike certified by UL 2849. With 750W power, hydraulic brakes, and up to 70 miles range.',
        specs: [{"label":"Power","value":"750W"},{"label":"Range","value":"70+ Miles"},{"label":"Brakes","value":"Hydraulic Brakes"},{"label":"Top Speed","value":"20 MPH"}],
        variants: [{"name":"G60 Pro","slug":"g60-pro","price":999,"image":"https://www.happyrunsports.com/cdn/shop/files/1000-G60Pro.jpg?v=1783506293"},{"name":"G60 Pro*2","slug":"g60-pro-2","price":1898,"image":"https://www.happyrunsports.com/cdn/shop/files/1000-G60Pro.jpg?v=1783506293"}]
      },
      '15kw-off-road-4x4-electric-atv': {
        id: '24',
        title: '15kw off Road 4X4 Electric ATV',
        slug: '15kw-off-road-4x4-electric-atv',
        price: 4600,
        category: 'Electric ATV',
        image: 'https://image.made-in-china.com/202f0j00wUqBhijzkSpN/15kw-off-Road-4X4-Electric-ATV.jpg',
        images: ['https://image.made-in-china.com/202f0j00wUqBhijzkSpN/15kw-off-Road-4X4-Electric-ATV.jpg', 'https://image.made-in-china.com/202f0j00dRovVBSlwKuN/15kw-off-Road-4X4-Electric-ATV.webp', 'https://image.made-in-china.com/202f0j00wGoBhFZUyspy/15kw-off-Road-4X4-Electric-ATV.webp', 'https://image.made-in-china.com/202f0j00tUqBlaZsnjpd/15kw-off-Road-4X4-Electric-ATV.webp', 'https://image.made-in-china.com/202f0j00EfqBhzZWZsgd/15kw-off-Road-4X4-Electric-ATV.webp', 'https://image.made-in-china.com/202f0j00TGoBVhsMfjzm/15kw-off-Road-4X4-Electric-ATV.webp'],
        description: 'STS is an escrow service that protects both buyers and suppliers. Funds are held securely by Made-in-China.com until order terms (e.g., delivery, quality) are fulfilled Still deciding? Get samples of $ ! Platform-protected payments with refund support for eligible order issues. Manufacturer/Factory & Trading Company Industry-leading Audited Factory Suppliers with verified business licenses Audited by an independent third-party inspection agency High Repeat Buyers Choice More than 50% of buyers r',
        specs: [{"label":"Customization","value":"Available"},{"label":"Brake Type","value":"Disc Brake"},{"label":"Displacement","value":"Other"},{"label":"Shipping Cost","value":"Contact the supplier about freight and estimated delivery time."},{"label":"DOMENSION","value":"2314×1130×1370 mm"},{"label":"WHEEL BASE","value":"1460mm"},{"label":"GROUND CLEARANCE","value":"245mm"},{"label":"SEAT HIGH","value":"900mm"},{"label":"WEIGHT(WITH BATTERY)","value":"450kg"},{"label":"TURNING DIAMETER","value":"8500mm"}]
      },
      '170-mm-200cc-ykgo-steel-frame-169-5-114-5-83-8cm-electric-atv-efi': {
        id: '47',
        title: '170 mm 200cc Ykgo Steel Frame 169.5 *114.5 *83.8cm Electric ATV Efi',
        slug: '170-mm-200cc-ykgo-steel-frame-169-5-114-5-83-8cm-electric-atv-efi',
        price: 1024,
        category: 'Electric ATV',
        image: 'https://image.made-in-china.com/202f0j00ZYMeDNnFMKrE/170-mm-200cc-Ykgo-Steel-Frame-169-5-114-5-83-8cm-Electric-ATV-Efi.jpg',
        images: ['https://image.made-in-china.com/202f0j00ZYMeDNnFMKrE/170-mm-200cc-Ykgo-Steel-Frame-169-5-114-5-83-8cm-Electric-ATV-Efi.jpg', 'https://image.made-in-china.com/202f0j00OUeCHayEYSrT/170-mm-200cc-Ykgo-Steel-Frame-169-5-114-5-83-8cm-Electric-ATV-Efi.webp', 'https://image.made-in-china.com/202f0j00OfMCLzNsEKpt/170-mm-200cc-Ykgo-Steel-Frame-169-5-114-5-83-8cm-Electric-ATV-Efi.webp', 'https://image.made-in-china.com/202f0j00yGvCDlOWAsgt/170-mm-200cc-Ykgo-Steel-Frame-169-5-114-5-83-8cm-Electric-ATV-Efi.webp', 'https://image.made-in-china.com/202f0j00yUMCHenEZsut/170-mm-200cc-Ykgo-Steel-Frame-169-5-114-5-83-8cm-Electric-ATV-Efi.webp', 'https://image.made-in-china.com/202f0j00NUeMHyFgfsza/170-mm-200cc-Ykgo-Steel-Frame-169-5-114-5-83-8cm-Electric-ATV-Efi.webp'],
        description: 'STS is an escrow service that protects both buyers and suppliers. Funds are held securely by Made-in-China.com until order terms (e.g., delivery, quality) are fulfilled 170 mm 200cc Ykgo Steel Frame 169.5 *114.5 *83.8cm Electric ATV Efi Still deciding? Get samples of $ ! Platform-protected payments with refund support for eligible order issues. Manufacturer/Factory & Trading Company Industry-leading Audited Factory Suppliers with verified business licenses Audited by an independent third-party i',
        specs: [{"label":"Customization","value":"Available"},{"label":"Brake Type","value":"Disc Brake"},{"label":"Displacement","value":"200CC"},{"label":"Shipping Cost","value":"Contact the supplier about freight and estimated delivery time."},{"label":"DOMENSION","value":"1964×1058×1324 mm"},{"label":"SEATHEIGHT","value":"830 mm"},{"label":"WHEEL BASE","value":"1200 mm"},{"label":"GROUND CLEARANCE","value":"170 mm"},{"label":"WEIGHT","value":"206 kg"},{"label":"LOADING CAPACITY","value":"180 kg"}]
      },
      'terrax-250-petrol-atv-250cc-2wd-epa-youth-off-road-atv-electric-start-reverse-gear': {
        id: '74',
        title: 'Terrax 250 Petrol ATV 250cc 2WD EPA Youth off Road ATV Electric Start Reverse Gear',
        slug: 'terrax-250-petrol-atv-250cc-2wd-epa-youth-off-road-atv-electric-start-reverse-gear',
        price: 1200,
        category: 'Electric ATV',
        image: 'https://image.made-in-china.com/202f0j00CGOMyIoqyFgB/Terrax-250-Petrol-ATV-250cc-2WD-EPA-Youth-off-Road-ATV-Electric-Start-Reverse-Gear.jpg',
        images: ['https://image.made-in-china.com/202f0j00CGOMyIoqyFgB/Terrax-250-Petrol-ATV-250cc-2WD-EPA-Youth-off-Road-ATV-Electric-Start-Reverse-Gear.jpg', 'https://image.made-in-china.com/202f0j00CGNeFkoRMnzv/Terrax-250-Petrol-ATV-250cc-2WD-EPA-Youth-off-Road-ATV-Electric-Start-Reverse-Gear.webp', 'https://image.made-in-china.com/202f0j00BfNvFSqPQnpC/Terrax-250-Petrol-ATV-250cc-2WD-EPA-Youth-off-Road-ATV-Electric-Start-Reverse-Gear.webp', 'https://image.made-in-china.com/202f0j00CfnBNwkYQOuv/Terrax-250-Petrol-ATV-250cc-2WD-EPA-Youth-off-Road-ATV-Electric-Start-Reverse-Gear.webp', 'https://image.made-in-china.com/202f0j00SRNenYcswOgv/Terrax-250-Petrol-ATV-250cc-2WD-EPA-Youth-off-Road-ATV-Electric-Start-Reverse-Gear.webp', 'https://image.made-in-china.com/202f0j00jYFeNIbcwypB/Terrax-250-Petrol-ATV-250cc-2WD-EPA-Youth-off-Road-ATV-Electric-Start-Reverse-Gear.webp'],
        description: 'STS is an escrow service that protects both buyers and suppliers. Funds are held securely by Made-in-China.com until order terms (e.g., delivery, quality) are fulfilled Terrax 250 Petrol ATV 250cc 2WD EPA Youth off Road ATV Electric Start Reverse Gear Still deciding? Get samples of $ ! Platform-protected payments with refund support for eligible order issues. Manufacturer/Factory & Trading Company Industry-leading Audited Factory Suppliers with verified business licenses Audited by an independen',
        specs: [{"label":"Customization","value":"Available"},{"label":"Brake Type","value":"Disc Brake"},{"label":"Displacement","value":"250CC"},{"label":"Shipping Cost","value":"Contact the supplier about freight and estimated delivery time."},{"label":"DOMENSION","value":"1964×1058×1324 mm"},{"label":"SEATHEIGHT","value":"830 mm"},{"label":"WHEEL BASE","value":"1200 mm"},{"label":"GROUND CLEARANCE","value":"170 mm"},{"label":"WEIGHT","value":"213 kg"},{"label":"LOADING CAPACITY","value":"180 kg"}]
      },
      'premium-efi-4wd-adults-atv-400cc-farm-work-quad-bike-beast-450l': {
        id: '79',
        title: 'Premium Efi 4WD Adults ATV 400cc Farm Work Quad Bike Beast 450L',
        slug: 'premium-efi-4wd-adults-atv-400cc-farm-work-quad-bike-beast-450l',
        price: 2520,
        category: 'Electric ATV',
        image: 'https://image.made-in-china.com/202f0j00zGbBDFLJZvgp/Premium-Efi-4WD-Adults-ATV-400cc-Farm-Work-Quad-Bike-Beast-450L.jpg',
        images: ['https://image.made-in-china.com/202f0j00zGbBDFLJZvgp/Premium-Efi-4WD-Adults-ATV-400cc-Farm-Work-Quad-Bike-Beast-450L.jpg', 'https://image.made-in-china.com/202f0j00IRbBHELMsvpz/Premium-Efi-4WD-Adults-ATV-400cc-Farm-Work-Quad-Bike-Beast-450L.webp', 'https://image.made-in-china.com/202f0j00LRovHpInYeug/Premium-Efi-4WD-Adults-ATV-400cc-Farm-Work-Quad-Bike-Beast-450L.webp', 'https://image.made-in-china.com/202f0j00DYkBLVPqaeru/Premium-Efi-4WD-Adults-ATV-400cc-Farm-Work-Quad-Bike-Beast-450L.webp', 'https://image.made-in-china.com/202f0j00PYoBLeDEsvur/Premium-Efi-4WD-Adults-ATV-400cc-Farm-Work-Quad-Bike-Beast-450L.webp', 'https://image.made-in-china.com/202f0j00IRkCHNLKCvru/Premium-Efi-4WD-Adults-ATV-400cc-Farm-Work-Quad-Bike-Beast-450L.webp'],
        description: 'STS is an escrow service that protects both buyers and suppliers. Funds are held securely by Made-in-China.com until order terms (e.g., delivery, quality) are fulfilled Premium Efi 4WD Adults ATV 400cc Farm Work Quad Bike Beast 450L Still deciding? Get samples of $ ! Platform-protected payments with refund support for eligible order issues. Manufacturer/Factory & Trading Company Industry-leading Audited Factory Suppliers with verified business licenses Audited by an independent third-party inspe',
        specs: [{"label":"Customization","value":"Available"},{"label":"Brake Type","value":"Disc Brake"},{"label":"Displacement","value":"450cc"},{"label":"Shipping Cost","value":"Contact the supplier about freight and estimated delivery time."},{"label":"DOMENSION","value":"2315x1144x1340mm"},{"label":"WHEEL BASE","value":"1460 mm"},{"label":"GROUND CLEARANCE","value":"250mm"},{"label":"WEIGHT","value":"353kg"},{"label":"LOADING CAPACITY","value":"240kg"},{"label":"FUEL TANK CAPACITY","value":"17L"}]
      },
      'powerful-yk450a': {
        id: '91',
        title: 'Powerful Yk450A',
        slug: 'powerful-yk450a',
        price: 2520,
        category: 'Electric ATV',
        image: 'https://image.made-in-china.com/202f0j00GfhBdVYlOCuQ/Powerful-Yk450A-2-ATV-4WD-Beast-450L-for-Farming-Tasks.jpg',
        images: ['https://image.made-in-china.com/202f0j00GfhBdVYlOCuQ/Powerful-Yk450A-2-ATV-4WD-Beast-450L-for-Farming-Tasks.jpg', 'https://image.made-in-china.com/202f0j00YUVBmeGzOMuT/Powerful-Yk450A-2-ATV-4WD-Beast-450L-for-Farming-Tasks.webp', 'https://image.made-in-china.com/202f0j00fGVMmyYoHBzE/Powerful-Yk450A-2-ATV-4WD-Beast-450L-for-Farming-Tasks.webp', 'https://image.made-in-china.com/202f0j00rUlBJtfyJvgE/Powerful-Yk450A-2-ATV-4WD-Beast-450L-for-Farming-Tasks.webp', 'https://image.made-in-china.com/202f0j00pRiewrYCJvuE/Powerful-Yk450A-2-ATV-4WD-Beast-450L-for-Farming-Tasks.webp', 'https://image.made-in-china.com/202f0j00pfWCJiUlJMrQ/Powerful-Yk450A-2-ATV-4WD-Beast-450L-for-Farming-Tasks.webp'],
        description: 'STS is an escrow service that protects both buyers and suppliers. Funds are held securely by Made-in-China.com until order terms (e.g., delivery, quality) are fulfilled Powerful Yk450A-2 ATV 4WD Beast 450L for Farming Tasks Still deciding? Get samples of $ ! Platform-protected payments with refund support for eligible order issues. Manufacturer/Factory & Trading Company Industry-leading Audited Factory Suppliers with verified business licenses Audited by an independent third-party inspection age',
        specs: [{"label":"Customization","value":"Available"},{"label":"Brake Type","value":"Disc Brake"},{"label":"Displacement","value":"450cc"},{"label":"Shipping Cost","value":"Contact the supplier about freight and estimated delivery time."},{"label":"DOMENSION","value":"2315x1144x1340mm"},{"label":"WHEEL BASE","value":"1460 mm"},{"label":"GROUND CLEARANCE","value":"250mm"},{"label":"WEIGHT","value":"353kg"},{"label":"LOADING CAPACITY","value":"240kg"},{"label":"FUEL TANK CAPACITY","value":"17L"}]
      }
    };

  return (products as any)[slug] || null;
}

export async function generateStaticParams() {
  // Extract all slugs from the mock products
  const productSlugs = [
      'happyrun-electric-dirt-bike-g300-pro',
      'happyrun-f18-electric-dirt-bike-with-mid-drive-for-teens-adults',
      'happyrun-4500w-electric-dirt-bike-g18-pro',
      'happyrun-electric-dirt-bike-g300-se',
      'g300se-ultra-electric-dirt-bike',
      'brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-19-16',
      'brz-neon-thunder-pro-72v-5000w-electric-dirt-bike-17-14',
      'neon-titan-x-the-next-level-junior-60v-2000w-electric-dirt-bike-p598671887',
      'junior-adult-brz-racing-pro-125cc-manual-dirt-bike-17-14-big-wheel-p462759872',
      'junior-adult-brz-racing-pro-140cc-manual-dirt-bike-17-14-big-wheel-p394616766',
      'brz-adult-racing-pro-250cc-19-16-big-wheel-dirt-bike-p691368254',
      'brz-125cc-racing-team-manual-pit-bike-14-12-p506960978',
      'junior-adult-brz-racing-pro-160cc-manual-dirt-bike-17-14-big-wheel-p690264002',
      'brz-racoon-pro-84v-60ah-12kw-road-legal-electric-dirt-bike-p677985061',
      'happyrun-g70-pro-dual-motor-dual-battery-electric-cargo-bike',
      'happyrun-g70-dual-battery-fast-electric-cargo-bike',
      'combo-sale-happyrun-tank-g70-pro',
      'happyrun-g60-pro-moped-style-offroad-electric-bike-fat-tire',
      '15kw-off-road-4x4-electric-atv',
      '170-mm-200cc-ykgo-steel-frame-169-5-114-5-83-8cm-electric-atv-efi',
      'terrax-250-petrol-atv-250cc-2wd-epa-youth-off-road-atv-electric-start-reverse-gear',
      'premium-efi-4wd-adults-atv-400cc-farm-work-quad-bike-beast-450l',
      'powerful-yk450a'
    ];
  return productSlugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const resolvedParams = await params;
  const product = await getProduct(resolvedParams.slug);
  
  if (!product) return { title: 'Product Not Found' };

  return {
    title: `${product.title} | e-quadbike.co.uk`,
    description: product.description,
    openGraph: {
      title: `${product.title} | e-quadbike.co.uk`,
      description: product.description,
      url: `https://www.e-quadbike.co.uk/shop/${resolvedParams.slug}`,
      images: [
        {
          url: product.image,
          width: 800,
          height: 600,
          alt: product.title,
        }
      ]
    },
    alternates: {
      canonical: `https://www.e-quadbike.co.uk/shop/${resolvedParams.slug}`,
    }
  };
}

export default async function ProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedParams = await params;
  const resolvedSearchParams = await searchParams;
  const product = await getProduct(resolvedParams.slug);

  if (!product) {
    notFound();
  }

  const activeVariantSlug = resolvedSearchParams?.variant as string | undefined;
  let activeVariant: any = null;
  let displayPrice = product.price;
  let displayImages = product.images || [product.image];

  if (product.variants && product.variants.length > 0) {
    activeVariant = product.variants.find((v: any) => v.slug === activeVariantSlug) || product.variants[0];
    displayPrice = activeVariant.price;
    if (activeVariant.image) {
      displayImages = [activeVariant.image, ...displayImages.filter((img: string) => img !== activeVariant.image)];
    }
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": activeVariant ? `${product.title} - ${activeVariant.name}` : product.title,
    "image": activeVariant?.image || product.image,
    "description": product.description,
    "sku": activeVariant ? `${product.id}-${activeVariant.slug}` : product.id,
    "brand": {
      "@type": "Brand",
      "name": "e-quadbike"
    },
    "offers": {
      "@type": "Offer",
      "url": `https://e-quadbike.co.uk/shop/${product.slug}${activeVariant ? `?variant=${activeVariant.slug}` : ''}`,
      "priceCurrency": "GBP",
      "price": displayPrice,
      "priceValidUntil": "2027-12-31",
      "itemCondition": "https://schema.org/NewCondition",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "e-quadbike.co.uk"
      }
    }
  };

  return (
    <div className="bg-[#050505] text-white min-h-screen py-16 relative overflow-hidden">
      {/* Schema Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Ambient Gradient */}
      <div className="absolute inset-x-0 top-0 h-[500px] bg-gradient-to-b from-blue-950/15 via-transparent to-transparent pointer-events-none z-0" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Navigation Breadcrumbs */}
        <nav className="text-sm mb-10" aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center space-x-2 text-gray-400 font-medium">
            <li>
              <Link href="/" className="hover:text-blue-400 transition-colors">Home</Link>
            </li>
            <li>
              <span className="text-gray-600">/</span>
            </li>
            <li>
              <Link href="/shop" className="hover:text-blue-400 transition-colors">Shop</Link>
            </li>
            <li>
              <span className="text-gray-600">/</span>
            </li>
            <li className="text-white font-semibold" aria-current="page">
              {product.title}
            </li>
          </ol>
        </nav>

        {/* Back Link */}
        <div className="mb-8">
          <Link href="/shop" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Fleet
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Product Image Card with Gallery */}
          <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-2xl p-3 backdrop-blur-md">
            <ProductImageGallery title={product.title} images={displayImages} />
          </div>

          {/* Right Column: Product Purchasing / Specs Details */}
          <div className="lg:col-span-5 flex flex-col">
            {/* Category / Badge */}
            <div className="mb-4 flex items-center justify-between">
              <span className="text-[10px] font-extrabold text-blue-400 uppercase tracking-widest">
                {product.category}
              </span>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-xs text-gray-400 font-bold ml-1">5.0</span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold text-white tracking-tighter mb-4 leading-tight">
              {product.title}
              {activeVariant && (
                <span className="block text-xl font-bold text-blue-400 mt-2">
                  Variation: {activeVariant.name}
                </span>
              )}
            </h1>
            
            <div className="text-3xl font-black text-white mb-6">
              £{displayPrice.toLocaleString()}
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-2">Inc. VAT</span>
            </div>
            
            <p className="text-gray-400 text-base leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Variant Selector */}
            {product.variants && product.variants.length > 1 && (
              <div className="mb-8">
                <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Select Variation</h3>
                <div className="flex flex-wrap gap-3">
                  {product.variants.map((v: any) => {
                    const isSelected = activeVariant ? activeVariant.slug === v.slug : false;
                    return (
                      <Link
                        key={v.slug}
                        href={`/shop/${product.slug}?variant=${v.slug}`}
                        scroll={false}
                        className={`px-4 py-3 rounded-xl border text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                          isSelected
                            ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-600/20'
                            : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:border-white/20'
                        }`}
                      >
                        {v.name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Technical Specifications Grid */}
            <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Technical Specs</h3>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {product.specs.map((spec: any, i: number) => (
                <div key={i} className="bg-white/5 p-4 rounded-xl border border-white/10 backdrop-blur-md flex flex-col justify-center">
                  <div className="text-[10px] text-gray-400 uppercase tracking-wider font-extrabold mb-1">{spec.label}</div>
                  <div className="font-extrabold text-white text-base">{spec.value}</div>
                </div>
              ))}
            </div>

            {/* Actions Panel */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link href={`/checkout?title=${encodeURIComponent(product.title + (activeVariant ? ` - ${activeVariant.name}` : ''))}&price=${displayPrice}`} className="flex-grow inline-flex h-14 items-center justify-center rounded-full bg-blue-600 px-8 text-sm font-bold uppercase tracking-wider text-white shadow-lg shadow-blue-600/20 hover:bg-blue-500 hover:scale-[1.01] active:scale-95 transition-all duration-200 cursor-pointer">
                Place Order Now
              </Link>
            </div>
            
            {/* Trust Badges */}
            <div className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
              <ul className="space-y-4 text-xs font-semibold text-gray-300">
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <Check className="h-3.5 w-3.5" />
                  </div>
                  Fast Nationwide UK Delivery
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <Shield className="h-3.5 w-3.5" />
                  </div>
                  2-Year Full Comprehensive Warranty
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center text-white">
                    <Info className="h-3.5 w-3.5" />
                  </div>
                  Arrives fully assembled, configured and ready to ride
                </li>
              </ul>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
