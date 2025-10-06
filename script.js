function volume_sphere() {
    //Write your code here
	
  let radiusInput = document.getElementById("radius").value;

  // 2. Convert to a number
  let radius = parseFloat(radiusInput);

  // 3. Validate input: must be a non-negative number
  if (isNaN(radius) || radius < 0) {
    document.getElementById("volume").value = "NaN";
    return false;
  }

  // 4. Calculate the volume using the formula: V = (4/3) * π * r³
  let volume = (4 / 3) * Math.PI * Math.pow(radius, 3);

  // 5. Round the result to 4 decimal places
  let roundedVolume = volume.toFixed(4);

  // 6. Display the result in the output field
  document.getElementById("volume").value = roundedVolume;

  return false; // prevent form submission (optional if used with a form)
}

  
}

window.onload = document.getElementById('MyForm').onsubmit = volume_sphere;
