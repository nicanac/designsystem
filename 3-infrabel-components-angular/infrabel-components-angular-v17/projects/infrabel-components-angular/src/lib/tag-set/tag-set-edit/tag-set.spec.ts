import { TagSet } from './tag-set';
import { Tag } from '../tag';

function containsExactlyInAnyOrderElementsOf(actTags: Tag[], expTags: Tag[]) {
    expect(actTags).toEqual(expTags);
}

describe('add', () => {
    it.each([
        [[], {label: 'A', iconClass: null, disabled: true}, [{label: 'A', iconClass: null, disabled: true}]],

    ])('when tag set contains \'%s\' and tag \'%s\' added, expect resulting tag set to be \'%s\'', (initTags: Tag[], tagToAdd: Tag, resultTags: Tag[]) => {
        const tagSet = new TagSet(initTags);
        tagSet.add(tagToAdd);
        containsExactlyInAnyOrderElementsOf(tagSet.values(), resultTags);
    });
});



test('when empty and tag (A, no icon, disabled) added, should contain (A, no icon, disabled)', () => {
    const tagSet = new TagSet();
    tagSet.add({label: 'A', iconClass: null, disabled: true});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: true}]);
});

test('when empty and tag (A, no icon, enabled) added, should contain (A, no icon, enabled)', () => {
    const tagSet = new TagSet();
    tagSet.add({label: 'A', iconClass: null, disabled: false});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: false}]);
});

test('when empty and tag (A, icon, disabled) added, should contain (A, icon, disabled)', () => {
    const tagSet = new TagSet();
    tagSet.add({label: 'A', iconClass: 'far fa-icons', disabled: true});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: 'far fa-icons', disabled: true}]);
});

test('when empty and tag (A, icon, enabled) added, should contain (A, icon, enabled)', () => {
    const tagSet = new TagSet();
    tagSet.add({label: 'A', iconClass: 'far fa-icons', disabled: false});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: 'far fa-icons', disabled: false}]);
});

test('when empty and label A removed, should contain nothing', () => {
    const tagSet = new TagSet();
    tagSet.delete('A');
    containsExactlyInAnyOrderElementsOf(tagSet.values(), []);
});

test('when contains (A, no icon, disabled) and tag (A, no icon, disabled) added, should contain (A, no icon, disabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: null, disabled: true}]);
    tagSet.add({label: 'A', iconClass: null, disabled: true});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: true}]);
});

test('when contains (A, no icon, disabled) and tag (A, no icon, enabled) added, should contain (A, no icon, disabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: null, disabled: true}]);
    tagSet.add({label: 'A', iconClass: null, disabled: false});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: true}]);
});

test('when contains (A, no icon, disabled) and tag (A, icon, disabled) added, should contain (A, no icon, disabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: null, disabled: true}]);
    tagSet.add({label: 'A', iconClass: 'far fa-icons', disabled: true});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: true}]);
});

test('when contains (A, no icon, disabled) and tag (A, icon, enabled) added, should contain (A, no icon, disabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: null, disabled: true}]);
    tagSet.add({label: 'A', iconClass: 'far fa-icons', disabled: false});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: true}]);
});

test('when contains (A, no icon, disabled) and tag (B, no icon, disabled) added, should contain (A, no icon, disabled) and (B, no icon, disabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: null, disabled: true}]);
    tagSet.add({label: 'B', iconClass: null, disabled: true});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: true}, {label: 'B', iconClass: null, disabled: true}]);
});

test('when contains (A, no icon, disabled) and tag (B, no icon, enabled) added, should contain (A, no icon, disabled) and (B, no icon, enabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: null, disabled: true}]);
    tagSet.add({label: 'B', iconClass: null, disabled: false});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: true}, {label: 'B', iconClass: null, disabled: false}]);
});

test('when contains (A, no icon, disabled) and tag (B, icon, disabled) added, should contain (A, no icon, disabled) and (B, icon, disabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: null, disabled: true}]);
    tagSet.add({label: 'B', iconClass: 'far fa-icons', disabled: true});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: true}, {label: 'B', iconClass: 'far fa-icons', disabled: true}]);
});

test('when contains (A, no icon, disabled) and tag (B, icon, enabled) added, should contain (A, no icon, disabled) and (B, icon, enabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: null, disabled: true}]);
    tagSet.add({label: 'B', iconClass: 'far fa-icons', disabled: false});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: true}, {label: 'B', iconClass: 'far fa-icons', disabled: false}]);
});

test('when contains (A, no icon, disabled) and label A removed, should contain (A, no icon, disabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: null, disabled: true}]);
    tagSet.delete('A');
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: true}]);
});

test('when contains (A, no icon, disabled) and label B removed, should contain (A, no icon, disabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: null, disabled: true}]);
    tagSet.delete('B');
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: true}]);
});

test('when contains (A, no icon, enabled) and tag (A, no icon, disabled) added, should contain (A, no icon, enabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: null, disabled: false}]);
    tagSet.add({label: 'A', iconClass: null, disabled: true});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: false}]);
});

test('when contains (A, no icon, enabled) and tag (A, no icon, enabled) added, should contain (A, no icon, enabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: null, disabled: false}]);
    tagSet.add({label: 'A', iconClass: null, disabled: false});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: false}]);
});

test('when contains (A, no icon, enabled) and tag (A, icon, disabled) added, should contain (A, no icon, enabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: null, disabled: false}]);
    tagSet.add({label: 'A', iconClass: 'far fa-icons', disabled: true});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: false}]);
});

test('when contains (A, no icon, enabled) and tag (A, icon, enabled) added, should contain (A, no icon, enabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: null, disabled: false}]);
    tagSet.add({label: 'A', iconClass: 'far fa-icons', disabled: false});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: false}]);
});

test('when contains (A, no icon, enabled) and tag (B, no icon, disabled) added, should contain (A, no icon, enabled) and (B, no icon, disabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: null, disabled: false}]);
    tagSet.add({label: 'B', iconClass: null, disabled: true});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: false}, {label: 'B', iconClass: null, disabled: true}]);
});

test('when contains (A, no icon, enabled) and tag (B, no icon, enabled) added, should contain (A, no icon, enabled) and (B, no icon, enabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: null, disabled: false}]);
    tagSet.add({label: 'B', iconClass: null, disabled: false});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: false}, {label: 'B', iconClass: null, disabled: false}]);
});

test('when contains (A, no icon, enabled) and tag (B, icon, disabled) added, should contain (A, no icon, enabled) and (B, icon, disabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: null, disabled: false}]);
    tagSet.add({label: 'B', iconClass: 'far fa-icons', disabled: true});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: false}, {label: 'B', iconClass: 'far fa-icons', disabled: true}]);
});

test('when contains (A, no icon, enabled) and tag (B, icon, enabled) added, should contain (A, no icon, enabled) and (B, icon, enabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: null, disabled: false}]);
    tagSet.add({label: 'B', iconClass: 'far fa-icons', disabled: false});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: false}, {label: 'B', iconClass: 'far fa-icons', disabled: false}]);
});

test('when contains (A, no icon, enabled) and label A removed, should contain nothing', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: null, disabled: false}]);
    tagSet.delete('A');
    containsExactlyInAnyOrderElementsOf(tagSet.values(), []);
});

test('when contains (A, no icon, enabled) and label B removed, should contain (A, no icon, enabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: null, disabled: false}]);
    tagSet.delete('B');
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: null, disabled: false}]);
});

test('when contains (A, icon, disabled) and tag (A, no icon, disabled) added, should contain (A, icon, disabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: 'far fa-icons', disabled: true}]);
    tagSet.add({label: 'A', iconClass: null, disabled: true});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: 'far fa-icons', disabled: true}]);
});

test('when contains (A, icon, disabled) and tag (A, no icon, enabled) added, should contain (A, icon, disabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: 'far fa-icons', disabled: true}]);
    tagSet.add({label: 'A', iconClass: null, disabled: false});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: 'far fa-icons', disabled: true}]);
});

test('when contains (A, icon, disabled) and tag (A, icon, disabled) added, should contain (A, icon, disabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: 'far fa-icons', disabled: true}]);
    tagSet.add({label: 'A', iconClass: 'far fa-icons', disabled: true});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: 'far fa-icons', disabled: true}]);
});

test('when contains (A, icon, disabled) and tag (A, icon, enabled) added, should contain (A, icon, disabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: 'far fa-icons', disabled: true}]);
    tagSet.add({label: 'A', iconClass: 'far fa-icons', disabled: false});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: 'far fa-icons', disabled: true}]);
});

test('when contains (A, icon, disabled) and tag (B, no icon, disabled) added, should contain (A, icon, disabled) and (B, no icon, disabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: 'far fa-icons', disabled: true}]);
    tagSet.add({label: 'B', iconClass: null, disabled: true});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: 'far fa-icons', disabled: true}, {label: 'B', iconClass: null, disabled: true}]);
});

test('when contains (A, icon, disabled) and tag (B, no icon, enabled) added, should contain (A, icon, disabled) and (B, no icon, enabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: 'far fa-icons', disabled: true}]);
    tagSet.add({label: 'B', iconClass: null, disabled: false});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: 'far fa-icons', disabled: true}, {label: 'B', iconClass: null, disabled: false}]);
});

test('when contains (A, icon, disabled) and tag (B, icon, disabled) added, should contain (A, icon, disabled) and (B, icon, disabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: 'far fa-icons', disabled: true}]);
    tagSet.add({label: 'B', iconClass: 'far fa-icons', disabled: true});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: 'far fa-icons', disabled: true}, {label: 'B', iconClass: 'far fa-icons', disabled: true}]);
});

test('when contains (A, icon, disabled) and tag (B, icon, enabled) added, should contain (A, icon, disabled) and (B, icon, enabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: 'far fa-icons', disabled: true}]);
    tagSet.add({label: 'B', iconClass: 'far fa-icons', disabled: false});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: 'far fa-icons', disabled: true}, {label: 'B', iconClass: 'far fa-icons', disabled: false}]);
});

test('when contains (A, icon, disabled) and label A removed, should contain nothing', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: 'far fa-icons', disabled: true}]);
    tagSet.delete('A');
    containsExactlyInAnyOrderElementsOf(tagSet.values(), []);
});

test('when contains (A, icon, disabled) and label B removed, should contain (A, icon, disabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: 'far fa-icons', disabled: true}]);
    tagSet.delete('B');
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: 'far fa-icons', disabled: true}]);
});

test('when contains (A, icon, enabled) and tag (A, no icon, disabled) added, should contain (A, icon, enabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: 'far fa-icons', disabled: false}]);
    tagSet.add({label: 'A', iconClass: null, disabled: true});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: 'far fa-icons', disabled: false}]);
});

test('when contains (A, icon, enabled) and tag (A, no icon, enabled) added, should contain (A, icon, enabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: 'far fa-icons', disabled: false}]);
    tagSet.add({label: 'A', iconClass: null, disabled: false});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: 'far fa-icons', disabled: false}]);
});

test('when contains (A, icon, enabled) and tag (A, icon, disabled) added, should contain (A, icon, enabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: 'far fa-icons', disabled: false}]);
    tagSet.add({label: 'A', iconClass: 'far fa-icons', disabled: true});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: 'far fa-icons', disabled: false}]);
});

test('when contains (A, icon, enabled) and tag (A, icon, enabled) added, should contain (A, icon, enabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: 'far fa-icons', disabled: false}]);
    tagSet.add({label: 'A', iconClass: 'far fa-icons', disabled: false});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: 'far fa-icons', disabled: false}]);
});

test('when contains (A, icon, enabled) and tag (B, no icon, disabled) added, should contain (A, icon, enabled) and (B, no icon, disabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: 'far fa-icons', disabled: false}]);
    tagSet.add({label: 'B', iconClass: null, disabled: true});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: 'far fa-icons', disabled: false}, {label: 'B', iconClass: null, disabled: true}]);
});

test('when contains (A, icon, enabled) and tag (B, no icon, enabled) added, should contain (A, icon, enabled) and (B, no icon, enabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: 'far fa-icons', disabled: false}]);
    tagSet.add({label: 'B', iconClass: null, disabled: false});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: 'far fa-icons', disabled: false}, {label: 'B', iconClass: null, disabled: false}]);
});

test('when contains (A, icon, enabled) and tag (B, icon, disabled) added, should contain (A, icon, enabled) and (B, icon, disabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: 'far fa-icons', disabled: false}]);
    tagSet.add({label: 'B', iconClass: 'far fa-icons', disabled: true});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: 'far fa-icons', disabled: false}, {label: 'B', iconClass: 'far fa-icons', disabled: true}]);
});

test('when contains (A, icon, enabled) and tag (B, icon, enabled) added, should contain (A, icon, enabled) and (B, icon, enabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: 'far fa-icons', disabled: false}]);
    tagSet.add({label: 'B', iconClass: 'far fa-icons', disabled: false});
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: 'far fa-icons', disabled: false}, {label: 'B', iconClass: 'far fa-icons', disabled: false}]);
});

test('when contains (A, icon, enabled) and label A removed, should contain nothing', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: 'far fa-icons', disabled: false}]);
    tagSet.delete('A');
    containsExactlyInAnyOrderElementsOf(tagSet.values(), []);
});

test('when contains (A, icon, enabled) and label B removed, should contain (A, icon, enabled)', () => {
    const tagSet = new TagSet([{label: 'A', iconClass: 'far fa-icons', disabled: false}]);
    tagSet.delete('B');
    containsExactlyInAnyOrderElementsOf(tagSet.values(), [{label: 'A', iconClass: 'far fa-icons', disabled: false}]);
});