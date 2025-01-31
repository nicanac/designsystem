import { TestBed } from '@angular/core/testing';
import { InfMenuItem } from '../menu-resources/models';
import { FilterNavPipe } from './filter-nav.pipe';
import { getTranslocoModule } from '../test-utils';

describe('FilterNavPipe', () => {
  let pipe: FilterNavPipe;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [getTranslocoModule()],
      providers: [FilterNavPipe],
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
          label: 'infrabel.now',
          inputSwitch: true,
          expanded: true,
          items: [{ label: 'infrabel.loading', expanded: true }],
        },
        { label: 'infrabel.loading', items: [] },
        { label: 'infrabel.cancel' },
      ];
      const filterIncludedInTranslation = 'Loading...';

      // Act
      const filteredItems = pipe.transform(items, filterIncludedInTranslation);

      // Assert
      expect(filteredItems.length).toEqual(2);
    });

    it('should filter "items" after convert "filterBy" to lowercase', () => {
      // Arrange
      const items: InfMenuItem[] = [{ label: 'infrabel.now' }];
      const filterIncludedInTranslation = 'NOW';

      // Act
      const filteredItems = pipe.transform(items, filterIncludedInTranslation);

      // Assert
      expect(filteredItems.length).toBe(1);
    });

    it('should filter "items" based on a partially matched "filterBy" string present in the translation', () => {
      // Arrange
      const items: InfMenuItem[] = [
        { label: 'infrabel.now', items: [{ label: 'infrabel.cancel' }] },
        { label: 'infrabel.cancel', items: [] },
        { label: 'infrabel.remove' },
      ];
      const filterincludedInTranslation = 'can';

      // Act
      const filteredItems = pipe.transform(items, filterincludedInTranslation);

      // Assert
      expect(filteredItems.length).toEqual(2);
    });

    it('should not filter "items" based on the "filterBy" string NOT present in the translation', () => {
      // Arrange
      const items: InfMenuItem[] = [
        { label: 'infrabel.now', items: [{ label: 'infrabel.cancel' }] },
        { label: 'infrabel.remove', items: [] },
        { label: 'infrabel.cancel' },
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
          label: 'infrabel.now',
          items: [
            { label: 'infrabel.loading', items: [{ label: 'infrabel.now' }] },
            { label: 'infrabel.remove' },
          ],
        },
        { label: 'infrabel.cancel' },
      ];
      const filterIncludedInTranslationForSubItem = 'Loading...';
      const filterIncludedInTranslationForSubSubItem = 'Remove';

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
        { label: 'infrabel.now', items: [], expanded: true },
        { label: 'infrabel.now', items: null },
      ];
      const filterincludedInTranslation = 'Now';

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
          label: 'infrabel.now',
          expanded: true,
          items: [{ label: 'infrabel.now', expanded: true }],
        },
        {
          // Item 2 without sub items,Item 3 without sub items and no expanded field
          label: 'infrabel.now',
          expanded: true,
          items: [],
        },
        { label: 'infrabel.now' },
      ];
      const filterIncludedInTranslation = 'now';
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

