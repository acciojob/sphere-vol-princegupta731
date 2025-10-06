function volume_sphere() {
  // 1. Get the radius input value
  let radiusInput = document.getElementById("radius").value;

  // 2. Convert it to a number
  let radius = parseFloat(radiusInput);

  // 3. Validate input: must be a number and non-negative
  if (isNaN(radius) || radius < 0) {
    document.getElementById("volume").value = "NaN";
    return false; // prevent form submission
  }

  // 4. Calculate volume: V = (4/3) * π * r³
  let volume = (4 / 3) * Math.PI * Math.pow(radius, 3);

  // 5. Round to 4 decimal places
  let roundedVolume = volume.toFixed(4);

  // 6. Display result
  document.getElementById("volume").value = roundedVolume;

  return false; // prevent form submission or page reload
}
