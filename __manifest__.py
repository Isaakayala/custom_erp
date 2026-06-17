{
    'name': 'Custom ERP Theme - Black & White',
    'version': '19.0.1.0.0',
    'category': 'Technical',
    'summary': 'Change the backend colors to white, black and gray para Odoo V.19',
    'author' : 'Isaac Ayala',
    'website' : 'https://isaakayala.odoo.com',
    'depends': ['base', 'web'],
    'assets': {
        'web.assets_backend': [
            'custom_erp/static/src/scss/black_white.scss',
            'custom_erp/static/src/js/color_customizer.js',
        ],
    },
    'images': ['static/description/banner.png'],
    'installable': True,
    'application': False,
}