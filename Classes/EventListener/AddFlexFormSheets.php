<?php

declare(strict_types=1);

namespace SpecialistaWeb\Newsstylist\EventListener;

use TYPO3\CMS\Core\Configuration\Event\AfterFlexFormDataStructureParsedEvent;
use TYPO3\CMS\Core\Utility\GeneralUtility;

/**
 * Adds the sheets "News StyList" and "Swiper slider" to the FlexForm of the EXT:news list plugins.
 *
 * Data structure key of the plugins: "*,news_pi1" (TYPO3 12/13) or "news_pi1" (TYPO3 14).
 * The XML files are read once per request; the parsed data structure is cached by the core.
 */
final class AddFlexFormSheets
{
    private const PLUGINS = ['news_pi1', 'news_newsliststicky', 'news_newsselectedlist'];

    private const SHEETS = [
        'newsstylist' => 'EXT:newsstylist/Configuration/FlexForms/Newsstylist.xml',
        'swiperslider' => 'EXT:newsstylist/Configuration/FlexForms/Swiperslider.xml',
    ];

    /** @var array<string, array<string, mixed>> */
    private array $parsedSheets = [];

    public function __invoke(AfterFlexFormDataStructureParsedEvent $event): void
    {
        $identifier = $event->getIdentifier();
        if (($identifier['type'] ?? '') !== 'tca'
            || ($identifier['tableName'] ?? '') !== 'tt_content'
            || ($identifier['fieldName'] ?? 'pi_flexform') !== 'pi_flexform'
        ) {
            return;
        }
        $key = (string)($identifier['dataStructureKey'] ?? '');
        $plugin = str_starts_with($key, '*,') ? substr($key, 2) : $key;
        if (!in_array($plugin, self::PLUGINS, true)) {
            return;
        }

        $dataStructure = $event->getDataStructure();
        foreach (self::SHEETS as $sheetName => $file) {
            $sheet = $this->getSheet($file);
            if ($sheet !== []) {
                $dataStructure['sheets'][$sheetName] = $sheet;
            }
        }
        $event->setDataStructure($dataStructure);
    }

    /**
     * @return array<string, mixed>
     */
    private function getSheet(string $file): array
    {
        if (!isset($this->parsedSheets[$file])) {
            $path = GeneralUtility::getFileAbsFileName($file);
            $xml = $path !== '' && is_file($path) ? (string)file_get_contents($path) : '';
            $parsed = $xml !== '' ? GeneralUtility::xml2array($xml) : [];
            $this->parsedSheets[$file] = is_array($parsed) ? $parsed : [];
        }
        return $this->parsedSheets[$file];
    }
}
