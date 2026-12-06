---
title: "PowerShell – vCheck Exchange"
date: "2014-08-29T11:15:07+03:00"
lastmod: "2017-09-15T12:19:03-04:00"
slug: "powershell-vcheck-exchange"
url: "/2014/08/29/powershell-vcheck-exchange/"
description: "Previously I have blogged about PowerCLI. This additional post describes how to use vCheck for Exchange with Exchange 2010."
categories:
  - "Microsoft"
  - "VMware"
tags:
  - "Exchange 2010"
  - "PowerShell"
  - "vCheck for Exchange"
wp_id: 1422
showComments: true
featureimage: "feature.jpg"
---

[![](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg)](/wp-content/uploads/2017/09/vcdx133-v21-e1504645726122.jpg) Previously I have blogged about [PowerCLI](http://wp.me/p4znjP-ka).  This additional post describes how to use [vCheck for Exchange](http://www.virtu-al.net/vcheck-pluginsheaders/vcheck/) with Exchange 2010.

**What is vCheck for Exchange and how should I use it?**

vCheck for Exchange is a set of Exchange PowerShell health check scripts that you run daily upon your Exchange 2010 environment; everything that you could think of is already included and then some, with the results being emailed to you.  Be aware that vCheck currently has four variants: vSphere, vCD Audit, Exchange 2010 and SCVMM.

1. You get vCheck-Exchange from here: [Virtu-al.net’s vCheck for Exchange](https://github.com/alanrenouf/vCheck-Exchange).
2. Unzip the vCheck-Exchange package to your PowerShell scripts directory on your Exchange CAS, HUB or Mail server.
3. Make sure that the service account you use has Exchange Administrator Read privileges.
4. Open PowerCLI and change directory to vCheck-Exchange-master.
5. You configure vCheck by typing **“.\vCheck.ps1 -config”** and answering the prompts.
6. To disable vCheck plugins, just type **“.\vCheck-Plugins.ps1”** and disable the modules you are not interested in.
7. Execute the script manually by typing **“.\vCheck.ps1”** and wait for the script to execute, check for any error messages that may need to be resolved and verify you get the vCheck report emailed to you.
8. Now you can create a daily task in Task Scheduler (procedure described above).

[![vCheck-Exchange](/wp-content/uploads/2014/08/vcheck-exchange.jpg)](/wp-content/uploads/2014/08/vcheck-exchange.jpg)

**How do I Run a PowerShell Script Automatically?**

This is the real magic of PowerCLI, using sophisticated scripts with program logic to perform scheduled tasks within vCenter:

- You have manually executed the script and tested that it works.
- Go to the Administration Tools folder and execute “Task Scheduler”.
- Select the “Task Scheduler Library” and you will see the existing tasks.
- Select “Create Task”.
- Select the “General” tab and enter the “Name” of the task.
- Select “Run whether the user is logged in or not”.
- Select “Run with highest privileges”.
- Select “Change User or Group” and enter the PowerCLI service account name and password.  Select “OK”.
- Select the “Trigger” tab and configure the schedule (eg. hourly, daily, weekly, monthly, yearly).  Then press “OK”.
- Select the “Action” tab and press “New”.
- Set the “Action” to “Start a program”.
- For “Program/script”, press “Browse” and select “powershell.exe” in the “C:\Windows\System32\WindowsPowerShell\v1.0\” directory.
- In the “Add arguments (optional)” field, enter the PowerShell script path, eg. “E:\vCheck-Exchange-master\vCheck.ps1”.  Press “OK”.
- Select the “Conditions” tab and deselect “Start the task only if the computer is on AC power”.  Press “OK”.
- Select the “Settings” tab and select “Allow this task to be run on demand”.
- Select “Stop this task if it runs longer than” and set the period slightly longer than it takes to execute.
- Select “If the running task does not end when requested, force it to stop”.
- For “If the task is already running, then the following rule applies” select “Do not start a new instance”.
- Press “OK” to complete the configuration of the new task.
- Select the new task from the “Task Scheduler Library” and right mouse click and press “Run”.  Verify that the task executes correctly.
- The PowerShell script will now execute automatically on the defined schedule.
- Be mindful of updating your operational procedures to reflect this automated task.

[![Task_Scheduler](/wp-content/uploads/2014/07/task_scheduler.jpg)![Task_Scheduler_Create_Task_General](/wp-content/uploads/2014/07/task_scheduler_create_task_general.jpg)![Task_Scheduler_Account](/wp-content/uploads/2014/07/task_scheduler_account.jpg)![Task_Scheduler_Create_Task_Trigger](/wp-content/uploads/2014/07/task_scheduler_create_task_trigger.jpg)![Task_Scheduler_Create_Task_Action](/wp-content/uploads/2014/07/task_scheduler_create_task_action.jpg)![Task_Scheduler_Create_Task_Condition](/wp-content/uploads/2014/07/task_scheduler_create_task_condition.jpg)](/wp-content/uploads/2014/07/task_scheduler.jpg)   [![Task_Scheduler_Create_Task_Settings](/wp-content/uploads/2014/07/task_scheduler_create_task_settings2.jpg)](/wp-content/uploads/2014/07/task_scheduler_create_task_settings2.jpg)![Task_Scheduler_Run](/wp-content/uploads/2014/07/task_scheduler_run.jpg)

**Other Resources**

- [VMware PowerCLI Product Page](https://web.archive.org/web/20140819122526/https://www.vmware.com/support/developer/PowerCLI/)
- [VMware PowerCLI Blog](http://blogs.vmware.com/PowerCLI/?src=vmw_so_vex_rvand_772)
- [VMware PowerCLI 5.1 Poster](http://blogs.vmware.com/PowerCLI/files/2012/09/PowerCLI_5_1_Poster.pdf)
- [VMware vSphere PowerCLI Reference](http://www.amazon.com/dp/0470890797?tag=arnivanlies-20&camp=14573&creative=327641&linkCode=as1&creativeASIN=0470890797&adid=1Z7SWZ0X65ZV4PYEQ2ER&)
- [VMware Comunity PowerPack](http://www.virtu-al.net/featured-scripts/vmware-powerpack/)
- [Arnem Van Lieshout](http://www.van-lieshout.com/category/scripts/powershell/)
- [Luc Dekens](http://www.lucd.info)
- [Jonathan Medd](http://www.jonathanmedd.net)
- [Arne Fokkema](http://ict-freak.nl)
- [Eric Sloof](http://www.ntpro.nl/blog/categories/10-PowerCLI)
- [Alan Renouf](http://www.virtu-al.net)
