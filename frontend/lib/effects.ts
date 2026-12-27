// Options d'apparence choisies dans Admin > Paramètres > Page d'accueil
// (les mêmes valeurs sont vérifiées côté API dans backend/src/utils/settings.js)

export type HeroShape = 'carre' | 'arche' | 'galet' | 'arrondi' | 'cercle' | 'polaroid';
export type AnnouncementAnimation = 'aucune' | 'defilement' | 'alternance' | 'brillance';
export type EffectLevel = 'aucune' | 'douces' | 'dynamiques';

export const HERO_SHAPES: { value: HeroShape; label: string; help: string }[] = [
  { value: 'arche', label: 'Arche', help: 'Haut arrondi, élégant' },
  { value: 'galet', label: 'Galet', help: 'Forme organique qui ondule' },
  { value: 'arrondi', label: 'Arrondi', help: 'Portrait aux coins doux' },
  { value: 'cercle', label: 'Cercle', help: 'Image ronde' },
  { value: 'polaroid', label: 'Photo inclinée', help: 'Cadre blanc posé de biais' },
  { value: 'carre', label: 'Carré', help: 'Format d’origine' },
];

export const ANNOUNCEMENT_ANIMATIONS: { value: AnnouncementAnimation; label: string; help: string }[] = [
  { value: 'defilement', label: 'Défilement', help: 'Le texte défile en continu' },
  { value: 'alternance', label: 'Messages alternés', help: 'Séparez plusieurs messages par |' },
  { value: 'brillance', label: 'Reflet lumineux', help: 'Un reflet passe sur le bandeau' },
  { value: 'aucune', label: 'Aucune', help: 'Texte fixe' },
];

export const EFFECT_LEVELS: { value: EffectLevel; label: string; help: string }[] = [
  { value: 'douces', label: 'Douces', help: 'Le contenu apparaît en fondu pendant le défilement' },
  { value: 'dynamiques', label: 'Dynamiques', help: 'En plus : image qui flotte, cartes qui se soulèvent, décor animé' },
  { value: 'aucune', label: 'Aucune', help: 'Site sans animation' },
];

export const isHeroShape = (v: unknown): v is HeroShape => HERO_SHAPES.some((s) => s.value === v);
export const isEffectLevel = (v: unknown): v is EffectLevel => EFFECT_LEVELS.some((s) => s.value === v);
