import _ from "lodash";

function matchesRequirementObject(card, requirements) {
  return Object.entries(requirements).every(([key, expected]) => {
    const value = _.get(card, key);

    if (
      expected &&
      typeof expected === "object" &&
      Object.prototype.hasOwnProperty.call(expected, "$contains")
    ) {
      return (
        typeof value === "string" &&
        typeof expected.$contains === "string" &&
        value.includes(expected.$contains)
      );
    }

    return _.isMatch(card, { [key]: expected });
  });
}

export default matchesRequirementObject;
