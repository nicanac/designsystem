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
    iconClass: hasIcon ? 'far fa-icons' : null,
    disabled: isDisabled,
  } as Tag;
}

describe('delete', () => {
  interface DeleteOpTestDataSet {
    initTags: Tag[];
    deleteLabel: string;
    resultTags: Tag[];
  }

  const testData: DeleteOpTestDataSet[] = [
    { initTags: [], deleteLabel: 'A', resultTags: [] },
    {
      initTags: [tag('A', noIcon, disabled)],
      deleteLabel: 'A',
      resultTags: [tag('A', noIcon, disabled)],
    },
    {
      initTags: [tag('A', noIcon, disabled)],
      deleteLabel: 'B',
      resultTags: [tag('A', noIcon, disabled)],
    },
    { initTags: [tag('A', noIcon, enabled)], deleteLabel: 'A', resultTags: [] },
    {
      initTags: [tag('A', noIcon, enabled)],
      deleteLabel: 'B',
      resultTags: [tag('A', noIcon, enabled)],
    },
    {
      initTags: [tag('A', withIcon, disabled)],
      deleteLabel: 'A',
      resultTags: [tag('A', withIcon, disabled)],
    },
    {
      initTags: [tag('A', withIcon, disabled)],
      deleteLabel: 'B',
      resultTags: [tag('A', withIcon, disabled)],
    },
    {
      initTags: [tag('A', withIcon, enabled)],
      deleteLabel: 'A',
      resultTags: [],
    },
    {
      initTags: [tag('A', withIcon, enabled)],
      deleteLabel: 'B',
      resultTags: [tag('A', withIcon, enabled)],
    },
  ];

  for (let i = 0; i < testData.length; i++) {
    it(`When tag set contains tags ${JSON.stringify(
      testData[i].initTags,
    )} and label '${
      testData[i].deleteLabel
    }' removed, expect resulting tag set to be ${JSON.stringify(
      testData[i].resultTags,
    )}`, () => {
      const tagSet = new TagSet(testData[i].initTags);
      tagSet.delete(testData[i].deleteLabel);
      containsExactlyInAnyOrderElementsOf(
        tagSet.values(),
        testData[i].resultTags,
      );
    });
  }
});

describe('add', () => {
  interface AddOpTestDataSet {
    initTags: Tag[];
    addTag: Tag;
    resultTags: Tag[];
  }

  const testData: AddOpTestDataSet[] = [
    {
      initTags: [],
      addTag: tag('A', noIcon, disabled),
      resultTags: [tag('A', noIcon, disabled)],
    },
    {
      initTags: [],
      addTag: tag('A', noIcon, enabled),
      resultTags: [tag('A', noIcon, enabled)],
    },
    {
      initTags: [],
      addTag: tag('A', withIcon, disabled),
      resultTags: [tag('A', withIcon, disabled)],
    },
    {
      initTags: [],
      addTag: tag('A', withIcon, enabled),
      resultTags: [tag('A', withIcon, enabled)],
    },
    {
      initTags: [tag('A', noIcon, disabled)],
      addTag: tag('A', noIcon, disabled),
      resultTags: [tag('A', noIcon, disabled)],
    },
    {
      initTags: [tag('A', noIcon, disabled)],
      addTag: tag('A', noIcon, enabled),
      resultTags: [tag('A', noIcon, disabled)],
    },
    {
      initTags: [tag('A', noIcon, disabled)],
      addTag: tag('A', withIcon, disabled),
      resultTags: [tag('A', noIcon, disabled)],
    },
    {
      initTags: [tag('A', noIcon, disabled)],
      addTag: tag('A', withIcon, enabled),
      resultTags: [tag('A', noIcon, disabled)],
    },
    {
      initTags: [tag('A', noIcon, disabled)],
      addTag: tag('B', noIcon, disabled),
      resultTags: [tag('A', noIcon, disabled), tag('B', noIcon, disabled)],
    },
    {
      initTags: [tag('A', noIcon, disabled)],
      addTag: tag('B', noIcon, enabled),
      resultTags: [tag('A', noIcon, disabled), tag('B', noIcon, enabled)],
    },
    {
      initTags: [tag('A', noIcon, disabled)],
      addTag: tag('B', withIcon, disabled),
      resultTags: [tag('A', noIcon, disabled), tag('B', withIcon, disabled)],
    },
    {
      initTags: [tag('A', noIcon, disabled)],
      addTag: tag('B', withIcon, enabled),
      resultTags: [tag('A', noIcon, disabled), tag('B', withIcon, enabled)],
    },
    {
      initTags: [tag('A', noIcon, enabled)],
      addTag: tag('A', noIcon, disabled),
      resultTags: [tag('A', noIcon, enabled)],
    },
    {
      initTags: [tag('A', noIcon, enabled)],
      addTag: tag('A', noIcon, enabled),
      resultTags: [tag('A', noIcon, enabled)],
    },
    {
      initTags: [tag('A', noIcon, enabled)],
      addTag: tag('A', withIcon, disabled),
      resultTags: [tag('A', noIcon, enabled)],
    },
    {
      initTags: [tag('A', noIcon, enabled)],
      addTag: tag('A', withIcon, enabled),
      resultTags: [tag('A', noIcon, enabled)],
    },
    {
      initTags: [tag('A', noIcon, enabled)],
      addTag: tag('B', noIcon, disabled),
      resultTags: [tag('A', noIcon, enabled), tag('B', noIcon, disabled)],
    },
    {
      initTags: [tag('A', noIcon, enabled)],
      addTag: tag('B', noIcon, enabled),
      resultTags: [tag('A', noIcon, enabled), tag('B', noIcon, enabled)],
    },
    {
      initTags: [tag('A', noIcon, enabled)],
      addTag: tag('B', withIcon, disabled),
      resultTags: [tag('A', noIcon, enabled), tag('B', withIcon, disabled)],
    },
    {
      initTags: [tag('A', noIcon, enabled)],
      addTag: tag('B', withIcon, enabled),
      resultTags: [tag('A', noIcon, enabled), tag('B', withIcon, enabled)],
    },
    {
      initTags: [tag('A', withIcon, disabled)],
      addTag: tag('A', noIcon, disabled),
      resultTags: [tag('A', withIcon, disabled)],
    },
    {
      initTags: [tag('A', withIcon, disabled)],
      addTag: tag('A', noIcon, enabled),
      resultTags: [tag('A', withIcon, disabled)],
    },
    {
      initTags: [tag('A', withIcon, disabled)],
      addTag: tag('A', withIcon, disabled),
      resultTags: [tag('A', withIcon, disabled)],
    },
    {
      initTags: [tag('A', withIcon, disabled)],
      addTag: tag('A', withIcon, enabled),
      resultTags: [tag('A', withIcon, disabled)],
    },
    {
      initTags: [tag('A', withIcon, disabled)],
      addTag: tag('B', noIcon, disabled),
      resultTags: [tag('A', withIcon, disabled), tag('B', noIcon, disabled)],
    },
    {
      initTags: [tag('A', withIcon, disabled)],
      addTag: tag('B', noIcon, enabled),
      resultTags: [tag('A', withIcon, disabled), tag('B', noIcon, enabled)],
    },
    {
      initTags: [tag('A', withIcon, disabled)],
      addTag: tag('B', withIcon, disabled),
      resultTags: [tag('A', withIcon, disabled), tag('B', withIcon, disabled)],
    },
    {
      initTags: [tag('A', withIcon, disabled)],
      addTag: tag('B', withIcon, enabled),
      resultTags: [tag('A', withIcon, disabled), tag('B', withIcon, enabled)],
    },
    {
      initTags: [tag('A', withIcon, enabled)],
      addTag: tag('A', noIcon, disabled),
      resultTags: [tag('A', withIcon, enabled)],
    },
    {
      initTags: [tag('A', withIcon, enabled)],
      addTag: tag('A', noIcon, enabled),
      resultTags: [tag('A', withIcon, enabled)],
    },
    {
      initTags: [tag('A', withIcon, enabled)],
      addTag: tag('A', withIcon, disabled),
      resultTags: [tag('A', withIcon, enabled)],
    },
    {
      initTags: [tag('A', withIcon, enabled)],
      addTag: tag('A', withIcon, enabled),
      resultTags: [tag('A', withIcon, enabled)],
    },
    {
      initTags: [tag('A', withIcon, enabled)],
      addTag: tag('B', noIcon, disabled),
      resultTags: [tag('A', withIcon, enabled), tag('B', noIcon, disabled)],
    },
    {
      initTags: [tag('A', withIcon, enabled)],
      addTag: tag('B', noIcon, enabled),
      resultTags: [tag('A', withIcon, enabled), tag('B', noIcon, enabled)],
    },
    {
      initTags: [tag('A', withIcon, enabled)],
      addTag: tag('B', withIcon, disabled),
      resultTags: [tag('A', withIcon, enabled), tag('B', withIcon, disabled)],
    },
    {
      initTags: [tag('A', withIcon, enabled)],
      addTag: tag('B', withIcon, enabled),
      resultTags: [tag('A', withIcon, enabled), tag('B', withIcon, enabled)],
    },
  ];

  for (let i = 0; i < testData.length; i++) {
    it(`When tag set contains tags ${JSON.stringify(
      testData[i].initTags,
    )} and tag '${JSON.stringify(
      testData[i].addTag,
    )}' added, expect resulting tag set to be ${JSON.stringify(
      testData[i].resultTags,
    )}`, () => {
      const tagSet = new TagSet(testData[i].initTags);
      tagSet.add(testData[i].addTag);
      containsExactlyInAnyOrderElementsOf(
        tagSet.values(),
        testData[i].resultTags,
      );
    });
  }
});