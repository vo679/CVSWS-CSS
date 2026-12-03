# CVSWS-CSS
custom styling for CVSWS to help with visibility

&nbsp;


Instructions for use: 
- Go to the Extensions button in Edge
- Click "Get Extensions for Microsoft Edge"
- Search for Custom Style Script, and install
- Once installed, click on the Extensions button again
- Click on the name button icon thing for Custom Style Script and click Open Options Page

You should be in dropdown:
`▼ III. Code`

&nbsp;


In the URL section, paste: 
`http://node1-ontrac.meritor.com/`

Click the large "+" button underneath, which will create a new entry in the section below

<img width="465" height="325" alt="image" src="https://github.com/user-attachments/assets/5662e6d9-e135-4afc-811b-4a18abc342e6" />



&nbsp;

This will create Entry #1.



&nbsp;

In the SCRIPT LINK / CODE Section, paste: 
`https://cdn.jsdelivr.net/gh/vo679/CVSWS-CSS@main/cvswsstyle.js`


In the STYLE LINK / CODE Section, paste: 
`https://cdn.jsdelivr.net/gh/vo679/CVSWS-CSS@main/cvswsstyle.css`


Repeat these steps to create entries #2 and #3 for:  
`http://node2-ontrac.meritor.com/`

and

`http://ontrac.meritor.com/`

<img width="455" height="262" alt="image" src="https://github.com/user-attachments/assets/1f0aeed1-7387-48ee-809d-5231b53843c3" />



&nbsp;

You're done. There is no Save Button, everything saves automatically and your browser will automatically apply any style changes as necessary, and will update as new ones are added.


&nbsp;

Feel free to put in a pull request if you want something added (or an issue request if something is broken) and I'll do my best; keeping in mind that any changes will affect EVERYONE with the extension installed. 
If you want something specifically just for your own tastes, you can add your custom CSS rules in the section at the bottom of your item Custom Style Script item where it says "Add CSS Code".


&nbsp;


&nbsp;
List of Changes Made: 

- Highlights Repair Facility Internal Notes
- Bolds Internal VIN comments (usually just registration, but may contain useful information that shouldn't be overlooked.
- Highlights if Time/Mileage Exceeds 3/300k to prompt double checking if OEM should be selected or not (and doubles as an easy Seal warranty check)
- Highlights the Owner Name in Case + VIN Registration if it is UNKNOWN, to prompt correcting it.
