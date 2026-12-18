Blättern zwischen Tagen, Wochen oder Monaten, mit dem Zeitraum in der Mitte.

## Daten

- `label`: der Zeitraum, etwa „KW 49“ oder „Heute“.
- `sublabel`: die Daten dazu, etwa „30. Nov – 4. Dez“ oder „Fr 4. Dez“.
- `onPrevious` und `onNext`: blättern. Ohne Handler ist der jeweilige Button deaktiviert.
- `previousLabel` und `nextLabel`: Beschriftungen für Screenreader, Standard „Vorige Woche“ und „Nächste Woche“. Bei Tagen „Voriger Tag“ und „Nächster Tag“ setzen.

## Einsatz

- Rechts im `PageHeader` über `actions`.
- Für eine Auswahl aus wenigen festen Zeiträumen `SegmentedControl`.

## Regeln

- Der Zeitraum in der Mitte ist kein Button. Zurück zu heute führt ein eigener `ghost`-Button „Heute“, wenn ein anderer Tag gewählt ist.
- Die Beschriftungen passen zur Einheit, die geblättert wird.
