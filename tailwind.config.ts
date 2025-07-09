/* eslint-disable ts/no-require-imports */
import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/configs/columns/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/*.{js,ts,jsx,tsx,mdx}',
    './src/templates/*.{js,ts,jsx,tsx,mdx}',
    './src/templates/**/*.{js,ts,jsx,tsx,mdx}',
    './src/helpers/color-style.ts',
  ],

  theme: {
    extend: {
      container: {
        padding: '1.25rem',
      },
      colors: {
        'background': 'hsl(var(--background))',
        'foreground': 'hsl(var(--foreground))',
        'charcoal-blue': 'var(--charcoal-blue)',
        'charcoal-gray': 'var(--charcoal-gray)',
        'semi-transparent': 'var(--semi-transparent)',
        'border': 'hsl(var(--border))',
        'card': {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        'popover': {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        'primary': {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        'secondary': {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        'tertiary': {
          DEFAULT: '#001E8C2E',
          foreground: 'hsl(var(--tertiary-foreground))',
        },
        'muted': {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        'accent': {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        'destructive': {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        'input': 'hsl(var(--input))',
        'ring': 'hsl(var(--ring))',
        'chart': {
          1: 'hsl(var(--chart-1))',
          2: 'hsl(var(--chart-2))',
          3: 'hsl(var(--chart-3))',
          4: 'hsl(var(--chart-4))',
          5: 'hsl(var(--chart-5))',
        },
        '0000000a': '#0000000a',
        'b3b3b3': '#b3b3b3',
        '00000014': '#00000014',
        'silver-gray': '#ebebeb',
        'luminous-white': '#fcfcfc',
        '333333': '#333333',
        'deep-army-green': 'rgb(179, 179, 179)',
        'slate-gray': 'rgb(153, 153, 153)',
        '666666': '#666666',
        'serene-pastel-green': '#ddfcd8',
        'deep-emerald-green': '#2a5822',
        'light-skin-tone': '#ffe3d3',
        'terracotta-brown': '#743b1b',
        'd6d6d6': '#d6d6d6',
        '999999': '#999999',
        'soft-powder-pink': '#fed8d8',
        'deep-burgundy-red': '#712727',
        'deep-navy-blue': '#18356d',
        'sky-blue': '#d1dffb',
        'morning-mist-gray': '#f1f1f1',
        'muted-metallic-gray': '#4c4c4c',
        'cccccc': '#cccccc',
      },
      padding: {
        1.5: '.375rem',
      },
      boxShadow: {
        header: '0px 2px 3.7px 0px rgba(184, 184, 184, 0.25)',
        dashboard: '0px 0px 17.49px 5.17px #CACACA40',
        dashboard2: '0px 0px 11.2px -3px #00000040',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
      screens: {
        980: '980px',
        780: '780px',
        750: '750px',
        690: '690px',
        530: '530px',
        430: '430px',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
export default config;
