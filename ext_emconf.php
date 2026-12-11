<?php

$EM_CONF[$_EXTKEY] = [
    'title' => 'News StyList',
    'description' => 'List view layouts for EXT:news: default, cards, carousel, newsletter, magazine, overlay cards, bento, timeline and press list, with several display options and an optional Swiper slider.',
    'category' => 'fe',
    'version' => '14.1.0',
    'state' => 'stable',
    'author' => 'Giulia Tuveri',
    'author_email' => 'gt@specialistaweb.it',
    'author_company' => 'Specialistaweb',
    'constraints' => [
        'depends' => [
            'php' => '8.1.0-8.5.99',
            'typo3' => '12.4.0-14.4.99',
            'bootstrap_package' => '15.0.0-16.99.99',
            'news' => '13.0.0-14.99.99',
        ],
        'conflicts' => [],
        'suggests' => [],
    ],
    'autoload' => [
        'psr-4' => [
            'SpecialistaWeb\\Newsstylist\\' => 'Classes/',
        ],
    ],
];
