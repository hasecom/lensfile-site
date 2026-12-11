import { Footer } from '@/components/Footer';
import { Hero } from './Hero';
import { Features } from './Features';
import { Gallery } from './Gallery';
import { Plans } from './Plans';
import { Spec } from './Spec';
import { Privacy } from './Privacy';

/** トップ(紹介ページ)。欄の順番はここで決める */
export const LandingPage = () => (
	<>
		<Hero />
		<main className="wrap">
			<Features />
			<Gallery />
			<Plans />
			<Spec />
			<Privacy />
		</main>
		<Footer page="home" />
	</>
);
