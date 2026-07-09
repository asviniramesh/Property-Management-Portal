class Notification < ApplicationRecord
  belongs_to :user
  belongs_to :booking, optional: true

  validates :user, presence: true
  validates :title, presence: true
end
