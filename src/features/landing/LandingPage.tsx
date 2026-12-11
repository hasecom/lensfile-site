import { Footer } from '@/components/Footer';
import { Hero } from './Hero';
import { Features } from './Features';
import { Gallery } from './Gallery';
import { Highlights } from './Highlights';
import { Plans } from './Plans';
import { Spec } from './Spec';

/** トップ(紹介ページ)。欄の順番はここで決める */
export const LandingPage = () => (
	<>
		<Hero />
		<main className="wrap">
			<Features />
			<Gallery />
			<Highlights />
			<Plans />
			<Spec />
		</main>
		<Footer page="home" />
	</>
);
