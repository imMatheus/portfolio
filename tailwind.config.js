module.exports = {
	content: ['./pages/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
	theme: {
		extend: {
			fontFamily: {
				grotesk: ['var(--font-grotesk)', 'sans-serif'],
				inter: ['var(--font-inter)', 'sans-serif'],
				roboto: ['var(--font-roboto)', 'sans-serif']
			},
			colors: {
				'spotify-green': '#1ed760',
				apple: '#57f287',
				dema: '#d8ff43',
				'dema-blue': '#1C58FD',
				black: '#23272a',
				'twitter-blue': 'rgb(29 155 240)',
				'twitter-white-text-grayed': 'rgb(83 100 113)',
				'twitter-olive': '#00ba7c',
				'twitter-candy-pink': '#f91880',
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				jmail: {
					surface: 'var(--color-jmail-surface)',
					'surface-hover': 'var(--color-jmail-surface-hover)',
					'surface-selected': 'var(--color-jmail-surface-selected)',
					'surface-selected-soft': 'var(--color-jmail-surface-selected-soft)',
					text: 'var(--color-jmail-text)',
					'text-secondary': 'var(--color-jmail-text-secondary)',
					'text-muted': 'var(--color-jmail-text-muted)',
					'text-dim': 'var(--color-jmail-text-dim)',
					'text-dimmer': 'var(--color-jmail-text-dimmer)',
					border: 'var(--color-jmail-border)',
					'border-light': 'var(--color-jmail-border-light)',
					'border-lighter': 'var(--color-jmail-border-lighter)',
					primary: 'var(--color-jmail-primary)',
					'button-border': 'var(--color-jmail-button-border)',
					notable: 'var(--color-jmail-notable)',
					'secondary-container': 'var(--color-jmail-secondary-container)',
					'on-secondary-container': 'var(--color-jmail-on-secondary-container)',
					flight: 'var(--color-jmail-flight)',
					document: 'var(--color-jmail-document)',
					imessage: 'var(--color-jmail-imessage)',
					appointment: 'var(--color-jmail-appointment)'
				}
			},
			keyframes: {
				'spinner-spin': {
					'0%': { opacity: '1' },
					'100%': { opacity: '0.15' }
				}
			},
			animation: {
				'spinner-spin': 'spinner-spin 1.2s linear infinite'
			}
		}
	},
	plugins: []
}
