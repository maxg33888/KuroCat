import type { CatSkinConfig } from './catSkins';

/**
 * 蜂蜜熊 (Honey Bear) — an original round, honey-gold bear drawn with the
 * procedural 2D cat engine. Original design: no Disney artwork, colours or names.
 */
export const HONEY_BEAR: CatSkinConfig = {
  id: 'honey-bear',
  name: '蜂蜜熊',
  emoji: '🐻',
  builtin: true,

  furColor: '#e5a640',
  furSecondaryColor: '#f0bd62',
  outlineColor: '#6b4423',
  legLineColor: 'rgba(107, 68, 35, 0.6)',
  pattern: 'solid',
  bellyBibColor: '#f8e3b4',

  earOuterColor: '#d8952f',
  earInnerColor: '#f6d39a',

  tailColor: '#e5a640',
  tailTipColor: '#d8952f',
  tailFluffy: false,
  tailStripes: false,
  tailStub: true,

  eyeColorTop: '#3a2414',
  eyeColorBottom: '#5a3a20',
  pupilColor: '#1c120a',
  eyeCatchlight: true,
  squintColor: '#4a2e1a',
  noseColor: '#4a2e1a',
  mouthColor: 'rgba(74, 46, 26, 0.85)',
  blushColor: '#f29a7a',
  whiskerColor: 'rgba(0,0,0,0)',
  eyebrowColor: '#8a5a2b',

  armColor: '#e5a640',
  pawColor: '#f0c070',
  pawOutlineColor: '#6b4423',

  accentColor: '#f5b82e',
  accentSideColor: '#c9841a',

  faceShape: 'round',
  headWidth: 1.12,
  earShape: 'round',
  earScale: 0.9,
  earSpacing: 1.08,
  eyeScale: 0.78,
  eyeAspect: 1.0,
  eyeSpacing: 1.04,
  pupilShape: 'round',
  pupilScale: 1.2,
  noseShape: 'round',
  noseScale: 1.45,
  mouthShape: 'smile',
  mouthScale: 1.1,
  whiskerLength: 0,
  eyebrowStyle: 'soft',
  blushAlways: true,
  blushScale: 1.1,
  bodyChubbiness: 1.22,
  spots: [],
};
