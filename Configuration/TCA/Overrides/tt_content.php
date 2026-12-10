<?php
declare(strict_types=1);

use TYPO3\CMS\Core\Utility\GeneralUtility;
use B13\Container\Tca\Registry;
use B13\Container\Tca\ContainerConfiguration;

defined('TYPO3') || die();

GeneralUtility::makeInstance(Registry::class)->configureContainer(

    new ContainerConfiguration(
        'mt1x12Column', // CType
        'Single background container', // label
        'Ein einspaltiges Inhaltselement', // description
        [
            [
                [
                    'name' => 'Inhalt',
                    'colPos' => 110,
                    'colspan' => 1,
                ],
            ],

        ]

    )
        // override default configurations
        ->setSaveAndCloseInNewContentElementWizard(false)
);

GeneralUtility::makeInstance(Registry::class)->configureContainer(

    new ContainerConfiguration(
        'mt3x4Column', // CType
        '3x4 background container', // label
        'Ein dreispaltiges Inhaltselement', // description
        [
            [
                [
                    'name' => 'Inhalt',
                    'colPos' => 110,
                    'colspan' => 1,
                    'allowedContentTypes'=> 'pfadfinden_texttopimage, pfadfinden_smallctaimage, text, pfadfinden_quoteelement, pfadfinden_iconelement'
                ],
                [
                    'name' => 'Inhalt',
                    'colPos' => 120,
                    'colspan' => 1,
                    'allowedContentTypes'=> 'pfadfinden_texttopimage, pfadfinden_smallctaimage, text, pfadfinden_quoteelement, pfadfinden_iconelement'
                ],
                [
                    'name' => 'Inhalt',
                    'colPos' => 130,
                    'colspan' => 1,
                    'allowedContentTypes'=> 'pfadfinden_texttopimage, pfadfinden_smallctaimage, text, pfadfinden_quoteelement, pfadfinden_iconelement'
                ]
            ],

        ]

    )
        // override default configurations
        ->setSaveAndCloseInNewContentElementWizard(false)
);

GeneralUtility::makeInstance(Registry::class)->configureContainer(

    new ContainerConfiguration(
        'mt1x8-1x4Column', // CType
        '1x8-1x4 background container', // label
        'Ein zweispaltiges Inhaltselement', // description
        [
            [
                [
                    'name' => 'Inhalt',
                    'colPos' => 110,
                    'colspan' => 2,
                ],
                [
                    'name' => 'Inhalt',
                    'colPos' => 120,
                    'colspan' => 1,
                    'allowedContentTypes'=> 'pfadfinden_texttopimage, pfadfinden_smallctaimage, text, pfadfinden_quoteelement, pfadfinden_iconelement'
                ]
            ],

        ]

    )
        // override default configurations
        ->setSaveAndCloseInNewContentElementWizard(false)
);

GeneralUtility::makeInstance(Registry::class)->configureContainer(

    new ContainerConfiguration(
        'mt1x4-1x8Column', // CType
        '1x4-1x8 background container', // label
        'Ein zweispaltiges Inhaltselement', // description
        [
            [
                [
                    'name' => 'Inhalt',
                    'colPos' => 110,
                    'colspan' => 1,
                    'allowedContentTypes'=> 'pfadfinden_texttopimage, pfadfinden_smallctaimage, text, pfadfinden_quoteelement, pfadfinden_iconelement'
                ],
                [
                    'name' => 'Inhalt',
                    'colPos' => 120,
                    'colspan' => 2,
                ]
            ],

        ]

    )
        // override default configurations
        ->setSaveAndCloseInNewContentElementWizard(false)
);

GeneralUtility::makeInstance(Registry::class)->configureContainer(

    new ContainerConfiguration(
        'mt2x6Column', // CType
        '2x6 background container', // label
        'Ein zweispaltiges Inhaltselement', // description
        [
            [
                [
                    'name' => 'Inhalt',
                    'colPos' => 110,
                    'colspan' => 1,
                ],
                [
                    'name' => 'Inhalt',
                    'colPos' => 120,
                    'colspan' => 1,
                ]
            ],

        ]

    )
        // override default configurations
        ->setSaveAndCloseInNewContentElementWizard(false)
);
