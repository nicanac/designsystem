import { TestBed } from '@angular/core/testing';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { InfMenuItem } from '../menu-resources/models';
import { FilterNavPipe } from './filter-nav.pipe';

const mockTranslateService = {
  instant: (key: string) => {
    const translations: { [key: string]: string } = {
      'Item 1': 'element 1',
      'Item 2': 'element 2',
      'Another Item': 'autre element',
      'Sub Item 1': 'sous element 1',
      'Sub Sub Item 1': 'sous sous element 1',
    };
    return translations[key] || key;
  },
};
describe('FilterNavPipe', () => {
  let pipe: FilterNavPipe;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
      providers: [
        FilterNavPipe,
        { provide: TranslateService, useValue: mockTranslateService },
      ],
    });
    pipe = TestBed.inject(FilterNavPipe);
  });

  it('should create an instance of FilterNavPipe', () => {
    expect(pipe).toBeTruthy();
  });

  describe('Handling empty filter string', () => {
    it('should collapse "items" when "filterBy" is empty and "isInputSearch" is true', () => {
      // Arrange
      const items: InfMenuItem[] = [
        { label: 'Item 1', expanded: true, items: [{ label: 'Subitem 1' }] },
        { label: 'Item 2', expanded: true, items: [] },
        { label: 'Item 3', expanded: true },
      ];

      // Act
      const filteredItems = pipe.transform(items, '', true);

      // Assert
      const isNotExpanded = false;
      expect(filteredItems.length).toEqual(3);
      expect(filteredItems[0].expanded).toEqual(isNotExpanded);
      expect(filteredItems[1].expanded).toEqual(isNotExpanded);
      expect(filteredItems[2].expanded).toEqual(isNotExpanded);
    });

    it('should retain item expansion when "filterBy" is empty and "isInputSearch" is false', () => {
      // Arrange
      const items: InfMenuItem[] = [
        { label: 'Item 1', expanded: true, items: [{ label: 'Subitem 1' }] },
      ];

      // Act
      const filteredItems = pipe.transform(items, '', false);

      // Assert
      const isExpanded = true;
      expect(filteredItems.length).toEqual(1);
      expect(filteredItems[0].expanded).toEqual(isExpanded);
    });

    it('should retain item expansion when "filterBy" is empty and "isInputSearch" is not provided', () => {
      // Arrange
      const items: InfMenuItem[] = [
        { label: 'Item 1', expanded: true, items: [{ label: 'Subitem 1' }] },
      ];

      // Act
      const filteredItems = pipe.transform(items, '');

      // Assert
      const isExpanded = true;
      expect(filteredItems.length).toEqual(1);
      expect(filteredItems[0].expanded).toEqual(isExpanded);
    });
  });

  describe('Filtering with a non-empty filter string', () => {
    it('should filter "items" based on the "filterBy" string present in the translation', () => {
      // Arrange
      const items: InfMenuItem[] = [
        {
          label: 'Item 1',
          inputSwitch: true,
          expanded: true,
          items: [{ label: 'Item 1', expanded: true }],
        },
        { label: 'Item 2', items: [] },
        { label: 'Another Item' },
      ];
      const filterIncludedInTranslation = 'element';

      // Act
      const filteredItems = pipe.transform(items, filterIncludedInTranslation);

      // Assert
      expect(filteredItems.length).toEqual(3);
    });

    it('should filter "items" after convert "filterBy" to lowercase', () => {
      // Arrange
      const items: InfMenuItem[] = [{ label: 'Item 1' }];
      const filterIncludedInTranslation = 'ELEMENT 1';

      // Act
      const filteredItems = pipe.transform(items, filterIncludedInTranslation);

      // Assert
      expect(filteredItems.length).toBe(1);
    });

    it('should filter "items" based on a partially matched "filterBy" string present in the translation', () => {
      // Arrange
      const items: InfMenuItem[] = [
        { label: 'Item 1', items: [{ label: 'Sub Item 1' }] },
        { label: 'Item 2', items: [] },
        { label: 'Another Item' },
      ];
      const filterincludedInTranslation = 'ele';

      // Act
      const filteredItems = pipe.transform(items, filterincludedInTranslation);

      // Assert
      expect(filteredItems.length).toEqual(3);
    });

    it('should not filter "items" based on the "filterBy" string NOT present in the translation', () => {
      // Arrange
      const items: InfMenuItem[] = [
        { label: 'Item 1', items: [{ label: 'Sub Item 1' }] },
        { label: 'Item 2', items: [] },
        { label: 'Another Item' },
      ];
      const filterNotIncludedInTranslation = 'none';

      // Act
      const filteredItems = pipe.transform(
        items,
        filterNotIncludedInTranslation,
      );

      // Assert
      expect(filteredItems.length).toEqual(0);
    });

    it('should not filter when "items" are empty array', () => {
      const filteredItems = pipe.transform([], 'item');
      expect(filteredItems.length).toEqual(0);
    });

    it('should filter "nested items" based on the "filterBy" string present in the translation', () => {
      // Arrange
      const items: InfMenuItem[] = [
        {
          label: 'Principal Item',
          items: [
            { label: 'Sub Item 1', items: [{ label: 'Sub Sub Item 1' }] },
            { label: 'Sub Item 2' },
          ],
        },
        { label: 'Item 2' },
      ];
      const filterIncludedInTranslationForSubItem = 'sous element 1';
      const filterIncludedInTranslationForSubSubItem = 'sous sous element 1';

      // Act
      const filteredSubItems = pipe.transform(
        items,
        filterIncludedInTranslationForSubItem,
      );
      const filteredSubSubItems = pipe.transform(
        items,
        filterIncludedInTranslationForSubSubItem,
      );

      // Assert
      expect(filteredSubItems.length).toEqual(1);
      expect(filteredSubSubItems.length).toEqual(1);
    });

    it('should handle "items" with empty or null "sub-items"', () => {
      // Arrange
      const items: InfMenuItem[] = [
        { label: 'Item 1', items: [], expanded: true },
        { label: 'Item 2', items: null },
      ];
      const filterincludedInTranslation = 'element';

      // Act
      const filteredItems = pipe.transform(items, filterincludedInTranslation);

      // Assert
      expect(filteredItems.length).toEqual(2);
      expect(filteredItems[0].expanded).toEqual(true);
      expect(filteredItems[1].expanded).toBeUndefined();
    });

    it('should update the "expanded" property based on the presence of "sub-items" when "isInputSearch" is true and the "filterBy" present in the translation', () => {
      // Arrange
      const items: InfMenuItem[] = [
        {
          // Item with sub items
          label: 'Item 1',
          expanded: true,
          items: [{ label: 'Item 1', expanded: true }],
        },
        {
          // Item 2 without sub items,Item 3 without sub items and no expanded field
          label: 'Item 2',
          expanded: true,
          items: [],
        },
        { label: 'Another Item' },
      ];
      const filterIncludedInTranslation = 'element';
      const isExpanded = true;
      const isNotExpanded = false;

      // Act
      const filteredItems = pipe.transform(
        items,
        filterIncludedInTranslation,
        true,
      );

      // Assert
      expect(filteredItems[0].expanded).toBe(isExpanded);
      expect(filteredItems[1].expanded).toBe(isNotExpanded);
      expect(filteredItems[2].expanded).toBe(isNotExpanded);
    });
  });
});
