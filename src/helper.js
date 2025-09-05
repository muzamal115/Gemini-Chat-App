
  export const checkHeading=(str)=>{
      return str.startsWith("**") && str.endsWith("*");
  }

  export const replaceHeadingStart=(str)=>{
    return str.replace(/^\*+|\*+$/g, "");

  }