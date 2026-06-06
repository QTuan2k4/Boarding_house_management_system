/** @type {import('tailwindcss').Config} */
// eslint-disable-next-line no-undef
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: '',
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      fontSize: {
        'heading-2': '2.5rem',
        'heading-4': '1.5rem',
        'section-paragraph': [
          'calc(1.25rem - 1px)',
          {
            fontWeight: '500',
            textAlign: 'center',
          },
        ],
        paragraph: [
          'calc(1rem - 3px)',
          {
            fontWeight: '500',
          },
        ],
        "headline-sm": ["20px", {"lineHeight": "28px", "fontWeight": "600"}],
        "body-sm": ["14px", {"lineHeight": "20px", "fontWeight": "400"}],
        "display-lg-mobile": ["28px", {"lineHeight": "34px", "letterSpacing": "-0.01em", "fontWeight": "700"}],
        "display-lg": ["36px", {"lineHeight": "44px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
        "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
        "label-sm": ["12px", {"lineHeight": "16px", "fontWeight": "500"}],
        "label-md": ["14px", {"lineHeight": "20px", "fontWeight": "600"}],
        "headline-md": ["24px", {"lineHeight": "32px", "letterSpacing": "-0.01em", "fontWeight": "600"}],
        "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}]
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        "headline-sm": ["Inter"],
        "body-sm": ["Inter"],
        "display-lg-mobile": ["Inter"],
        "display-lg": ["Inter"],
        "body-md": ["Inter"],
        "label-sm": ["Inter"],
        "label-md": ["Inter"],
        "headline-md": ["Inter"],
        "body-lg": ["Inter"]
      },
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: {
          DEFAULT: 'hsl(var(--foreground))',
          lighten: 'hsl(var(--foreground-lighten))',
          darken: 'hsl(var(--foreground-darken))',
        },
        primary: {
          DEFAULT: '#3525cd',
          darken: '#2b1da5',
        },
        secondary: {
          DEFAULT: '#2C3E5D',
          foreground: '#2C3E5D',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        dark: {
          DEFAULT: 'hsl(var(--dark))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        customBackground: '#F7F8F9',
        blue: {
          DEFAULT: '#2563EB',
          darken: '#0062E0',
          dark: '#172B4D',
        },
        tertiary: '#626F86',
        "error-container": "#ffdad6",
        "on-surface": "#111c2d",
        "tertiary-fixed": "#e1e0ff",
        "on-primary": "#ffffff",
        "on-error": "#ffffff",
        "on-tertiary": "#ffffff",
        "surface-container-highest": "#d8e3fb",
        "on-secondary-container": "#004666",
        "on-primary-fixed": "#0f0069",
        "inverse-primary": "#c3c0ff",
        "inverse-surface": "#263143",
        "primary-fixed": "#e2dfff",
        "on-surface-variant": "#464555",
        "primary-fixed-dim": "#c3c0ff",
        "surface-variant": "#d8e3fb",
        "outline": "#777587",
        "on-tertiary-fixed-variant": "#2f2ebe",
        "on-error-container": "#93000a",
        "outline-variant": "#c7c4d8",
        "on-primary-container": "#dad7ff",
        "secondary-fixed": "#c9e6ff",
        "on-primary-fixed-variant": "#3323cc",
        "surface-container-lowest": "#ffffff",
        "primary-container": "#4f46e5",
        "tertiary-container": "#4b4dd8",
        "on-secondary-fixed": "#001e2f",
        "on-secondary": "#ffffff",
        "surface-container": "#e7eeff",
        "secondary-fixed-dim": "#89ceff",
        "on-background": "#111c2d",
        "inverse-on-surface": "#ecf1ff",
        "tertiary": "#3130c0",
        "surface-tint": "#4d44e3",
        "secondary-container": "#39b8fd",
        "surface-container-low": "#f0f3ff",
        "error": "#ba1a1a",
        "on-secondary-fixed-variant": "#004c6e",
        "surface-bright": "#f9f9ff",
        "secondary": "#006591",
        "on-tertiary-container": "#d9d8ff",
        "surface-container-high": "#dee8ff",
        "surface-dim": "#cfdaf2",
        "on-tertiary-fixed": "#07006c",
        "surface": "#f9f9ff",
        "tertiary-fixed-dim": "#c0c1ff",
      },
      content: {
        external: 'url("../src/assets/icons/external.svg")',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'var(--radius)',
        sm: 'calc(var(--radius) - 4px)',
        xl: "0.75rem",
        full: "9999px"
      },
      spacing: {
        "margin-mobile": "16px",
        "xl": "2.5rem",
        "sm": "0.75rem",
        "gutter": "24px",
        "xs": "0.5rem",
        "container-max": "1280px",
        "md": "1rem",
        "lg": "1.5rem",
        "base": "4px"
      },
      boxShadow: {
        'soft-focus': '0 4px 6px -1px rgba(79, 70, 229, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
      maxWidth: {
        default: '1200px',
      },
      backgroundImage: {
        'intella-primary': 'linear-gradient(130deg, #FF6482, #FF2D55)',
      },
    },
  },
  // eslint-disable-next-line no-undef
  plugins: [require('tailwindcss-animate')],
};
