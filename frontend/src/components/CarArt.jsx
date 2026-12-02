// Drawn stand-in used until a car has real photos.
const shapes = {
  Sedan: {
    body: 'M22 118c0-22 8-30 34-34l42-6 38-30c8-6 17-9 28-9h62c14 0 24 4 34 13l30 28 70 12c18 4 24 14 24 30v10c0 6-4 9-10 9H32c-6 0-10-3-10-9z',
    glass: ['M112 79l32-25c5-4 11-6 19-6h25v31z', 'M197 48h26c10 0 18 3 25 9l24 22h-75z'],
  },
  SUV: {
    body: 'M22 112c0-20 9-28 32-32l40-7 32-34c7-7 15-10 27-10h139c14 0 23 5 29 16l22 38c34 6 41 15 41 34v14c0 6-4 10-10 10H32c-6 0-10-4-10-10z',
    glass: ['M108 73l28-29c4-4 9-6 17-6h38v35z', 'M200 38h53v35h-53z', 'M262 38h30c9 0 15 3 19 11l13 24h-62z'],
  },
  Pickup: {
    body: 'M22 108c0-18 9-25 30-28l34-6 30-35c6-7 14-10 25-10h73c10 0 15 5 15 15v32h147c6 0 9 4 9 10v45c0 6-4 10-10 10H32c-6 0-10-4-10-10z',
    glass: ['M101 73l26-30c4-4 9-6 16-6h28v36z', 'M180 37h35c5 0 7 3 7 8v28h-42z'],
  },
  Minivan: {
    body: 'M22 112c0-18 8-27 28-33l38-11 46-34c9-6 18-8 30-8h150c19 0 30 7 37 22l20 46c11 5 15 13 15 25v12c0 6-4 10-10 10H32c-6 0-10-4-10-10z',
    glass: ['M102 69l39-29c6-4 12-6 20-6h27v35z', 'M197 34h60v35h-60z', 'M266 34h46c13 0 20 5 25 15l9 20h-80z'],
  },
  Hatchback: {
    body: 'M48 116c0-19 9-28 30-32l32-7 34-31c8-7 17-10 29-10h90c15 0 25 5 33 16l25 36c22 6 31 16 31 32v11c0 6-4 10-10 10H58c-6 0-10-4-10-10z',
    glass: ['M126 77l29-25c5-5 11-6 19-6h25v31z', 'M208 46h55c10 0 16 3 21 11l14 20h-90z'],
  },
};

function Wheel({ x }) {
  return (
    <g transform={`translate(${x} 130)`}>
      <circle r="35" fill="var(--art-gap, #e9eef6)" />
      <circle r="29" fill="#10151f" />
      <g className="wheel-rim" stroke="#c9d1dc" strokeWidth="4.500" strokeLinecap="round">
        <circle r="17" fill="none" strokeWidth="3" />
        <path d="M0-15V15M-13-7.500L13 7.500M-13 7.500L13-7.500" />
      </g>
      <circle r="5" fill="#e4262f" />
    </g>
  );
}

function CarArt({ body = 'Sedan', paint = '#aeb7c4' }) {
  const shape = shapes[body] || shapes.Sedan;

  return (
    <svg className="car-art" viewBox="0 0 420 175" aria-hidden="true">
      <ellipse cx="210" cy="162" rx="190" ry="7" fill="#081b3c" opacity="0.16" />
      <path d={shape.body} fill={paint} stroke="rgba(8,27,60,0.28)" strokeWidth="2" />
      {shape.glass.map((path) => (
        <path key={path} d={path} fill="#1c3456" />
      ))}
      <path d="M24 106h20v10H24z" fill="#ffd36b" />
      <path d="M382 104h16v13h-16z" fill="#e4262f" />
      <Wheel x={98} />
      <Wheel x={325} />
    </svg>
  );
}

export default CarArt;
