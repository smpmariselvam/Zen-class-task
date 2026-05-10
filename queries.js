// 1. Find all topics taught in October

db.topics.find({
  date: {
    $gte: "2020-10-01",
    $lte: "2020-10-31"
  }
})


// 2. Find company drives between 15-Oct and 31-Oct

db.company_drives.find({
  date: {
    $gte: "2020-10-15",
    $lte: "2020-10-31"
  }
})


// 3. Find company drives and students appeared for placement

db.company_drives.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "students_appeared",
      foreignField: "user_id",
      as: "students"
    }
  }
])


// 4. Find number of problems solved by users

db.codekata.find({})


// 5. Find mentors with mentee count greater than 15

db.mentors.find({
  mentees_count: {
    $gt: 15
  }
})


// 6. Find absent users and task not submitted

db.attendance.aggregate([
  {
    $match: {
      status: "Absent"
    }
  },
  {
    $lookup: {
      from: "tasks",
      localField: "user_id",
      foreignField: "user_id",
      as: "task_info"
    }
  },
  {
    $match: {
      "task_info.submitted": false
    }
  }
])