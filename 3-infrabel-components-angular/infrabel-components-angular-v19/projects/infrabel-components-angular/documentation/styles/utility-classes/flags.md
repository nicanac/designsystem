# Flag Utility Class Documentation

## Overview

The `.flag` utility class is designed to display flags using CSS background images. It allows you to easily integrate flags into your web application or website.

## Usage

To use the `.flag` class, simply apply it to an HTML element. Optionally, you can also use the `.--square` modifier class to display square flags.

```html
<span class="flag flag-xx"></span>
<span class="flag flag-xx --square"></span>

```

## Available Nation Variables
Here is a list of all nation variables available for use with the .flag class:


| Class          | Nation              | Class          | Nation              |
|----------------|---------------------|----------------|---------------------|
| .flag-ad       | Andorra             | .flag-pk       | Pakistan            |
| .flag-ae       | United Arab Emirates| .flag-pl       | Poland              |
| .flag-af       | Afghanistan         | .flag-pm       | Saint Pierre and Miquelon|
| .flag-ag       | Antigua and Barbuda | .flag-pn       | Pitcairn            |
| .flag-ai       | Anguilla            | .flag-pr       | Puerto Rico         |
| .flag-al       | Albania             | .flag-ps       | Palestine           |
| .flag-am       | Armenia             | .flag-pt       | Portugal            |
| .flag-an       | Netherlands Antilles| .flag-pw       | Palau               |
| .flag-ao       | Angola              | .flag-py       | Paraguay            |
| .flag-aq       | Antarctica          | .flag-qa       | Qatar               |
| .flag-ar       | Argentina           | .flag-re       | Réunion             |
| .flag-as       | American Samoa      | .flag-ro       | Romania             |
| .flag-at       | Austria             | .flag-rs       | Serbia              |
| .flag-au       | Australia           | .flag-ru       | Russia              |
| .flag-aw       | Aruba               | .flag-rw       | Rwanda              |
| .flag-az       | Azerbaijan          | .flag-sa       | Saudi Arabia        |
| .flag-ba       | Bosnia and Herzegovina | .flag-sb    | Solomon Islands     |
| .flag-bb       | Barbados            | .flag-sc       | Seychelles          |
| .flag-bd       | Bangladesh          | .flag-sd       | Sudan               |
| .flag-be       | Belgium             | .flag-se       | Sweden              |
| .flag-bf       | Burkina Faso        | .flag-sg       | Singapore           |
| .flag-bg       | Bulgaria            | .flag-sh       | Saint Helena        |
| .flag-bh       | Bahrain             | .flag-si       | Slovenia            |
| .flag-bi       | Burundi             | .flag-sj       | Svalbard and Jan Mayen |
| .flag-bj       | Benin               | .flag-sk       | Slovakia            |
| .flag-bm       | Bermuda             | .flag-sl       | Sierra Leone        |
| .flag-bn       | Brunei Darussalam   | .flag-sm       | San Marino          |
| .flag-bo       | Bolivia             | .flag-sn       | Senegal             |
| .flag-br       | Brazil              | .flag-so       | Somalia             |
| .flag-bs       | Bahamas             | .flag-sr       | Suriname            |
| .flag-bt       | Bhutan              | .flag-ss       | South Sudan         |
| .flag-bv       | Bouvet Island       | .flag-st       | Sao Tome and Principe |
| .flag-bw       | Botswana            | .flag-sv       | El Salvador         |
| .flag-by       | Belarus             | .flag-sy       | Syria               |
| .flag-bz       | Belize              | .flag-sz       | Eswatini (Swaziland)|
| .flag-ca       | Canada              | .flag-tc       | Turks and Caicos Islands|
| .flag-cc       | Cocos (Keeling) Islands | .flag-td    | Chad                |
| .flag-cd       | Democratic Republic of the Congo | .flag-tf| French Southern Territories |
| .flag-cf       | Central African Republic | .flag-tg  | Togo                |
| .flag-cg       | Republic of the Congo | .flag-th     | Thailand            |
| .flag-ch       | Switzerland         | .flag-tj       | Tajikistan          |
| .flag-ci       | Côte d'Ivoire       | .flag-tk       | Tokelau             |
| .flag-ck       | Cook Islands        | .flag-tl       | Timor-Leste         |
| .flag-cl       | Chile               | .flag-tm       | Turkmenistan        |
| .flag-cm       | Cameroon            | .flag-tn       | Tunisia             |
| .flag-cn       | China               | .flag-to       | Tonga               |
| .flag-co       | Colombia            | .flag-tp       | East Timor (former Portuguese Timor) |
| .flag-cr       | Costa Rica          | .flag-tr       | Turkey              |
| .flag-cu       | Cuba                | .flag-tt       | Trinidad and Tobago |
| .flag-cv       | Cape Verde          | .flag-tv       | Tuvalu              |
| .flag-cx       | Christmas Island    | .flag-tw       | Taiwan              |
| .flag-cy       | Cyprus              | .flag-ty       | Tajikistan          |
| .flag-cz       | Czech Republic      | .flag-tz       | Tanzania            |
| .flag-de       | Germany             | .flag-ua       | Ukraine             |
| .flag-dj       | Djibouti            | .flag-ug       | Uganda              |
| .flag-dk       | Denmark             | .flag-gb       | United Kingdom      |
| .flag-dm       | Dominica            | .flag-um       | United States Minor Outlying Islands |
| .flag-do       | Dominican Republic  | .flag-us       | United States       |
| .flag-dz       | Algeria             | .flag-uy       | Uruguay             |
| .flag-ec       | Ecuador             | .flag-uz       | Uzbekistan          |
| .flag-ee       | Estonia             | .flag-va       | Vatican City        |
| .flag-eg       | Egypt               | .flag-vc       | Saint Vincent and the Grenadines |
| .flag-eh       | Western Sahara      | .flag-ve       | Venezuela           |
| .flag-er       | Eritrea             | .flag-vg       | British Virgin Islands |
| .flag-es       | Spain               | .flag-vi       | United States Virgin Islands |
| .flag-et       | Ethiopia            | .flag-vn       | Vietnam             |
| .flag-fi       | Finland             | .flag-vu       | Vanuatu             |
| .flag-fj       | Fiji                | .flag-wf       | Wallis and Futuna   |
| .flag-fk       | Falkland Islands (Malvinas) | .flag-ws  | Samoa               |
| .flag-fm       | Micronesia          | .flag-ye       | Yemen               |
| .flag-fo       | Faroe Islands       | .flag-za       | South Africa        |
| .flag-fr       | France              | .flag-zm       | Zambia              |
| .flag-ga       | Gabon               | .flag-zr       | Zaire               |
| .flag-gb       | United Kingdom      | .flag-zw       | Zimbabwe            |
| .flag-gd       | Grenada             |                |                     |
| .flag-ge       | Georgia             |                |                     |
| .flag-gf       | French Guiana       |                |                     |
| .flag-gg       | Guernsey            |                |                     |
| .flag-gh       | Ghana               |                |                     |
| .flag-gi       | Gibraltar           |                |                     |
| .flag-gl       | Greenland           |                |                     |
| .flag-gm       | Gambia              |                |                     |
| .flag-gn       | Guinea              |                |                     |
| .flag-gp       | Guadeloupe          |                |                     |
| .flag-gq       | Equatorial Guinea   |                |                     |
| .flag-gr       | Greece              |                |                     |
| .flag-gs       | South Georgia and the South Sandwich Islands | | |
| .flag-gt       | Guatemala           |                |                     |
| .flag-gu       | Guam                |                |                     |
| .flag-gw       | Guinea-Bissau       |                |                     |
| .flag-gy       | Guyana              |                |                     |
| .flag-hk       | Hong Kong           |                |                     |
| .flag-hm       | Heard Island and McDonald Islands | |             |
| .flag-hn       | Honduras            |                |                     |
| .flag-hr       | Croatia             |                |                     |
| .flag-ht       | Haiti               |                |                     |
| .flag-hu       | Hungary             |                |                     |
| .flag-id       | Indonesia           |                |                     |
| .flag-ie       | Ireland             |                |                     |
| .flag-il       | Israel              |                |                     |
| .flag-im       | Isle of Man         |                |                     |
| .flag-in       | India               |                |                     |
| .flag-io       | British Indian Ocean Territory |            |             |
| .flag-iq       | Iraq                |                |                     |
| .flag-ir       | Iran                |                |                     |
| .flag-is       | Iceland             |                |                     |
| .flag-it       | Italy               |                |                     |
| .flag-je       | Jersey              |                |                     |
| .flag-jm       | Jamaica             |                |                     |
| .flag-jo       | Jordan              |                |                     |
| .flag-jp       | Japan               |                |                     |
| .flag-ke       | Kenya               |                |                     |
| .flag-kg       | Kyrgyzstan          |                |                     |
| .flag-kh       | Cambodia            |                |                     |
| .flag-ki       | Kiribati            |                |                     |
| .flag-km       | Comoros             |                |                     |
| .flag-kn       | Saint Kitts and Nevis |              |                     |
| .flag-kp       | North Korea         |                |                     |
| .flag-kr       | South Korea         |                |                     |
| .flag-kw       | Kuwait              |                |                     |
| .flag-ky       | Cayman Islands      |                |                     |
| .flag-kz       | Kazakhstan          |                |                     |
| .flag-la       | Laos                |                |                     |
| .flag-lb       | Lebanon             |                |                     |
| .flag-lc       | Saint Lucia         |                |                     |
| .flag-li       | Liechtenstein       |                |                     |
| .flag-lk       | Sri Lanka           |                |                     |
| .flag-lr       | Liberia             |                |                     |
| .flag-ls       | Lesotho             |                |                     |
| .flag-lt       | Lithuania           |                |                     |
| .flag-lu       | Luxembourg          |                |                     |
| .flag-lv       | Latvia              |                |                     |
| .flag-ly       | Libya               |                |                     |
| .flag-ma       | Morocco             |                |                     |
| .flag-mc       | Monaco              |                |                     |
| .flag-md       | Moldova             |                |                     |
| .flag-me       | Montenegro          |                |                     |
| .flag-mf       | Saint Martin        |                |                     |
| .flag-mg       | Madagascar          |                |                     |
| .flag-mh       | Marshall Islands    |                |                     |
| .flag-mk       | North Macedonia     |                |                     |
| .flag-ml       | Mali                |                |                     |
| .flag-mm       | Myanmar (Burma)     |                |                     |
| .flag-mn       | Mongolia            |                |                     |
| .flag-mo       | Macau               |                |                     |
| .flag-mp       | Northern Mariana Islands |             |                     |
| .flag-mq       | Martinique          |                |                     |
| .flag-mr       | Mauritania          |                |                     |
| .flag-ms       | Montserrat          |                |                     |
| .flag-mt       | Malta               |                |                     |
| .flag-mu       | Mauritius           |                |                     |
| .flag-mv       | Maldives            |                |                     |
| .flag-mw       | Malawi              |                |                     |
| .flag-mx       | Mexico              |                |                     |
| .flag-my       | Malaysia            |                |                     |
| .flag-mz       | Mozambique          |                |                     |
| .flag-na       | Namibia             |                |                     |
| .flag-nc       | New Caledonia       |                |                     |
| .flag-ne       | Niger               |                |                     |
| .flag-nf       | Norfolk Island      |                |                     |
| .flag-ng       | Nigeria             |                |                     |
| .flag-ni       | Nicaragua           |                |                     |
| .flag-nl       | Netherlands         |                |                     |
| .flag-no       | Norway              |                |                     |
| .flag-np       | Nepal               |                |                     |
| .flag-nr       | Nauru               |                |                     |
| .flag-nu       | Niue                |                |                     |
| .flag-nz       | New Zealand         |                |                     |
| .flag-om       | Oman                |                |                     |
| .flag-pa       | Panama              |                |                     |
| .flag-pe       | Peru                |                |                     |
| .flag-pf       | French Polynesia    |                |                     |
| .flag-pg       | Papua New Guinea    |                |                     |
| .flag-ph       | Philippines         |                |                     |
