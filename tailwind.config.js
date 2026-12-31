import defaultTheme from 'tailwindcss/defaultTheme';
import colors from 'tailwindcss/colors';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',

    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.{js,jsx}',
    ],

    theme: {
        extend: {
            keyframes: {
                marquee: {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
            },
            animation: {
                marquee: 'marquee 30s linear infinite',
            },
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                cafe: {
                    primary: '#4d3004',
                    'primary-dark': '#2f1c03',
                    secondary: '#df2228',
                    'secondary-dark': '#b91c24',
                    'secondary-light': '#ffaaa7',
                    tertiary: '#fffaf3',
                    surface: '#f7efe5',
                    'surface-soft': '#fff5e9',
                    border: '#e8d9c8',
                    earth: '#916030',
                    tan: '#d9b786',
                    dark: '#1d130b',
                    'dark-surface': '#2c2015',
                    'dark-card': '#3c2b1d',
                    'dark-raised': '#4a3525',
                    'dark-border': '#775f4c',
                    'dark-text': '#f9f1e4',
                    'dark-muted': '#ded0c0',
                    'selection': '#fff0ed',
                    'dark-selection': '#513426',
                },
                current: "currentColor",
                transparent: "transparent",
                white: "#ffffff",
                black: "#101828",
                gray: {
                    ...colors.stone,
                    dark: "#1a2231"
                },
                slate: colors.stone,
                "theme-pink": {
                    500: "#ee46bc",
                },
                "theme-purple": {
                    500: "#7a5af8",
                },

                // Front End
                dark: "#1D2430",
                primary: "#e8281a",
                yellow: "#FBB040",
                white: "#FFFFFF",
                black: "#121723",
                "body-color": "#788293",
                "body-color-dark": "#959CB1",
                "gray-dark": "#1E232E",
                "gray-light": "#F0F2F9",
                stroke: "#E3E8EF",
                "stroke-dark": "#353943",
                "bg-color-dark": "#171C28",

                border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				saas: {
					red: "#DC2626",
					black: "#121212",
					darkGray: "#222222",
					lightGray: "#F8F8F8",
				},
                brand: {
                    25:  "#f2f7ff",
                    50:  "#ecf3ff",
                    100: "#dde9ff",
                    200: "#c2d6ff",
                    300: "#9cb9ff",
                    400: "#7592ff",
                    500: "#465fff",
                    600: "#3641f5",
                    700: "#2a31d8",
                    800: "#252dae",
                    900: "#262e89",
                    950: "#161950",
                },
                success: {
                    25: '#f6fef9',
                    50: '#ecfdf3',
                    100: '#d1fadf',
                    200: '#a6f4c5',
                    300: '#6ce9a6',
                    400: '#32d583',
                    500: '#12b76a',
                    600: '#039855',
                    700: '#027a48',
                    800: '#05603a',
                    900: '#054f31',
                    950: '#053321',
                },
                error: {
                    25: '#fffbfa',
                    50: '#fef3f2',
                    100: '#fee4e2',
                    200: '#fecdca',
                    300: '#fda29b',
                    400: '#f97066',
                    500: '#f04438',
                    600: '#d92d20',
                    700: '#b42318',
                    800: '#912018',
                    900: '#7a271a',
                    950: '#55160c',
                },
                warning: {
                    25: '#fffcf5',
                    50: '#fffaeb',
                    100: '#fef0c7',
                    200: '#fedf89',
                    300: '#fec84b',
                    400: '#fdb022',
                    500: '#f79009',
                    600: '#dc6803',
                    700: '#b54708',
                    800: '#93370d',
                    900: '#7a2e0e',
                    950: '#4e1d09',
                },
                "blue-light": {
                    25:  "#f5fbff",
                    50:  "#f0f9ff",
                    100: "#e0f2fe",
                    200: "#b9e6fe",
                    300: "#7cd4fd",
                    400: "#36bffa",
                    500: "#0ba5ec",
                    600: "#0086c9",
                    700: "#026aa2",
                    800: "#065986",
                    900: "#0b4a6f",
                    950: "#062c41",
                },
            },
        },
    },

    plugins: [forms],
};
