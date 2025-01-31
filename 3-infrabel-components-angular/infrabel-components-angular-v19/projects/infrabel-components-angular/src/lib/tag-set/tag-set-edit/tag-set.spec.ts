import { Tag } from '../tag';
import { TagSet } from './tag-set';

function containsExactlyInAnyOrderElementsOf(actTags: Tag[], expTags: Tag[]) {
  expect(actTags).toEqual(expTags);
}

const enabled: false = false;
const disabled: true = true;
const withIcon: true = true;
const noIcon: false = false;

function tag(label: string, hasIcon: boolean, isDisabled: boolean): Tag {
  return {
    label: label,
    icon: hasIcon ? 'far fa-icons' : null,
    disabled: isDisabled,
  } as Tag;
}

describe('delete', () => {
  interface DeleteOpTestDataSet {
    givenTags: Tag[];
    whenDeleteByLabel: string;
    thenTags: Tag[];
  }

  const testData: DeleteOpTestDataSet[] = [
    { givenTags: [], whenDeleteByLabel: 'A', thenTags: [] },
    {
      givenTags: [tag('A', noIcon, disabled)],
      whenDeleteByLabel: 'A',
      thenTags: [tag('A', noIcon, disabled)],
    },
    {
      givenTags: [tag('A', noIcon, disabled)],
      whenDeleteByLabel: 'B',
      thenTags: [tag('A', noIcon, disabled)],
    },
    {
      givenTags: [tag('A', noIcon, enabled)],
      whenDeleteByLabel: 'A',
      thenTags: [],
    },
    {
      givenTags: [tag('A', noIcon, enabled)],
      whenDeleteByLabel: 'B',
      thenTags: [tag('A', noIcon, enabled)],
    },
    {
      givenTags: [tag('A', withIcon, disabled)],
      whenDeleteByLabel: 'A',
      thenTags: [tag('A', withIcon, disabled)],
    },
    {
      givenTags: [tag('A', withIcon, disabled)],
      whenDeleteByLabel: 'B',
      thenTags: [tag('A', withIcon, disabled)],
    },
    {
      givenTags: [tag('A', withIcon, enabled)],
      whenDeleteByLabel: 'A',
      thenTags: [],
    },
    {
      givenTags: [tag('A', withIcon, enabled)],
      whenDeleteByLabel: 'B',
      thenTags: [tag('A', withIcon, enabled)],
    },
  ];

  for (let i = 0; i < testData.length; i++) {
    it(`When tag set contains tags ${JSON.stringify(
      testData[i].givenTags,
    )} and label '${
      testData[i].whenDeleteByLabel
    }' removed, expect resulting tag set to be ${JSON.stringify(
      testData[i].thenTags,
    )}`, () => {
      const tagSet = new TagSet(testData[i].givenTags);
      tagSet.remove(testData[i].whenDeleteByLabel);
      containsExactlyInAnyOrderElementsOf(
        tagSet.values(),
        testData[i].thenTags,
      );
    });
  }
});

describe('add', () => {
  interface AddOpTestDataSet {
    givenTags: Tag[];
    whenAddTag: Tag;
    thenTags: Tag[];
  }

  const testData: AddOpTestDataSet[] = [
    {
      givenTags: [],
      whenAddTag: tag('A', noIcon, disabled),
      thenTags: [tag('A', noIcon, disabled)],
    },
    {
      givenTags: [],
      whenAddTag: tag('A', noIcon, enabled),
      thenTags: [tag('A', noIcon, enabled)],
    },
    {
      givenTags: [],
      whenAddTag: tag('A', withIcon, disabled),
      thenTags: [tag('A', withIcon, disabled)],
    },
    {
      givenTags: [],
      whenAddTag: tag('A', withIcon, enabled),
      thenTags: [tag('A', withIcon, enabled)],
    },
    {
      givenTags: [tag('A', noIcon, disabled)],
      whenAddTag: tag('A', noIcon, disabled),
      thenTags: [tag('A', noIcon, disabled)],
    },
    {
      givenTags: [tag('A', noIcon, disabled)],
      whenAddTag: tag('A', noIcon, enabled),
      thenTags: [tag('A', noIcon, disabled)],
    },
    {
      givenTags: [tag('A', noIcon, disabled)],
      whenAddTag: tag('A', withIcon, disabled),
      thenTags: [tag('A', noIcon, disabled)],
    },
    {
      givenTags: [tag('A', noIcon, disabled)],
      whenAddTag: tag('A', withIcon, enabled),
      thenTags: [tag('A', noIcon, disabled)],
    },
    {
      givenTags: [tag('A', noIcon, disabled)],
      whenAddTag: tag('B', noIcon, disabled),
      thenTags: [tag('A', noIcon, disabled), tag('B', noIcon, disabled)],
    },
    {
      givenTags: [tag('A', noIcon, disabled)],
      whenAddTag: tag('B', noIcon, enabled),
      thenTags: [tag('A', noIcon, disabled), tag('B', noIcon, enabled)],
    },
    {
      givenTags: [tag('A', noIcon, disabled)],
      whenAddTag: tag('B', withIcon, disabled),
      thenTags: [tag('A', noIcon, disabled), tag('B', withIcon, disabled)],
    },
    {
      givenTags: [tag('A', noIcon, disabled)],
      whenAddTag: tag('B', withIcon, enabled),
      thenTags: [tag('A', noIcon, disabled), tag('B', withIcon, enabled)],
    },
    {
      givenTags: [tag('A', noIcon, enabled)],
      whenAddTag: tag('A', noIcon, disabled),
      thenTags: [tag('A', noIcon, enabled)],
    },
    {
      givenTags: [tag('A', noIcon, enabled)],
      whenAddTag: tag('A', noIcon, enabled),
      thenTags: [tag('A', noIcon, enabled)],
    },
    {
      givenTags: [tag('A', noIcon, enabled)],
      whenAddTag: tag('A', withIcon, disabled),
      thenTags: [tag('A', noIcon, enabled)],
    },
    {
      givenTags: [tag('A', noIcon, enabled)],
      whenAddTag: tag('A', withIcon, enabled),
      thenTags: [tag('A', noIcon, enabled)],
    },
    {
      givenTags: [tag('A', noIcon, enabled)],
      whenAddTag: tag('B', noIcon, disabled),
      thenTags: [tag('A', noIcon, enabled), tag('B', noIcon, disabled)],
    },
    {
      givenTags: [tag('A', noIcon, enabled)],
      whenAddTag: tag('B', noIcon, enabled),
      thenTags: [tag('A', noIcon, enabled), tag('B', noIcon, enabled)],
    },
    {
      givenTags: [tag('A', noIcon, enabled)],
      whenAddTag: tag('B', withIcon, disabled),
      thenTags: [tag('A', noIcon, enabled), tag('B', withIcon, disabled)],
    },
    {
      givenTags: [tag('A', noIcon, enabled)],
      whenAddTag: tag('B', withIcon, enabled),
      thenTags: [tag('A', noIcon, enabled), tag('B', withIcon, enabled)],
    },
    {
      givenTags: [tag('A', withIcon, disabled)],
      whenAddTag: tag('A', noIcon, disabled),
      thenTags: [tag('A', withIcon, disabled)],
    },
    {
      givenTags: [tag('A', withIcon, disabled)],
      whenAddTag: tag('A', noIcon, enabled),
      thenTags: [tag('A', withIcon, disabled)],
    },
    {
      givenTags: [tag('A', withIcon, disabled)],
      whenAddTag: tag('A', withIcon, disabled),
      thenTags: [tag('A', withIcon, disabled)],
    },
    {
      givenTags: [tag('A', withIcon, disabled)],
      whenAddTag: tag('A', withIcon, enabled),
      thenTags: [tag('A', withIcon, disabled)],
    },
    {
      givenTags: [tag('A', withIcon, disabled)],
      whenAddTag: tag('B', noIcon, disabled),
      thenTags: [tag('A', withIcon, disabled), tag('B', noIcon, disabled)],
    },
    {
      givenTags: [tag('A', withIcon, disabled)],
      whenAddTag: tag('B', noIcon, enabled),
      thenTags: [tag('A', withIcon, disabled), tag('B', noIcon, enabled)],
    },
    {
      givenTags: [tag('A', withIcon, disabled)],
      whenAddTag: tag('B', withIcon, disabled),
      thenTags: [tag('A', withIcon, disabled), tag('B', withIcon, disabled)],
    },
    {
      givenTags: [tag('A', withIcon, disabled)],
      whenAddTag: tag('B', withIcon, enabled),
      thenTags: [tag('A', withIcon, disabled), tag('B', withIcon, enabled)],
    },
    {
      givenTags: [tag('A', withIcon, enabled)],
      whenAddTag: tag('A', noIcon, disabled),
      thenTags: [tag('A', withIcon, enabled)],
    },
    {
      givenTags: [tag('A', withIcon, enabled)],
      whenAddTag: tag('A', noIcon, enabled),
      thenTags: [tag('A', withIcon, enabled)],
    },
    {
      givenTags: [tag('A', withIcon, enabled)],
      whenAddTag: tag('A', withIcon, disabled),
      thenTags: [tag('A', withIcon, enabled)],
    },
    {
      givenTags: [tag('A', withIcon, enabled)],
      whenAddTag: tag('A', withIcon, enabled),
      thenTags: [tag('A', withIcon, enabled)],
    },
    {
      givenTags: [tag('A', withIcon, enabled)],
      whenAddTag: tag('B', noIcon, disabled),
      thenTags: [tag('A', withIcon, enabled), tag('B', noIcon, disabled)],
    },
    {
      givenTags: [tag('A', withIcon, enabled)],
      whenAddTag: tag('B', noIcon, enabled),
      thenTags: [tag('A', withIcon, enabled), tag('B', noIcon, enabled)],
    },
    {
      givenTags: [tag('A', withIcon, enabled)],
      whenAddTag: tag('B', withIcon, disabled),
      thenTags: [tag('A', withIcon, enabled), tag('B', withIcon, disabled)],
    },
    {
      givenTags: [tag('A', withIcon, enabled)],
      whenAddTag: tag('B', withIcon, enabled),
      thenTags: [tag('A', withIcon, enabled), tag('B', withIcon, enabled)],
    },
  ];

  for (let i = 0; i < testData.length; i++) {
    it(`When tag set contains tags ${JSON.stringify(
      testData[i].givenTags,
    )} and tag '${JSON.stringify(
      testData[i].whenAddTag,
    )}' added, expect resulting tag set to be ${JSON.stringify(
      testData[i].thenTags,
    )}`, () => {
      const tagSet = new TagSet(testData[i].givenTags);
      tagSet.add(testData[i].whenAddTag);
      containsExactlyInAnyOrderElementsOf(
        tagSet.values(),
        testData[i].thenTags,
      );
    });
  }
});

